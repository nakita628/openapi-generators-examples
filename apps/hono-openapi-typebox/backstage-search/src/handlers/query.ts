import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { JsonObjectSchema, ErrorResponseResponse } from '../components'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const queryHandler = new Hono().get(
  '/query',
  describeRoute({
    operationId: 'Query',
    description: 'Query documents with a given filter.',
    tags: ['Search'],
    responses: {
      '200': {
        description: 'Ok',
        content: {
          'application/json': {
            schema: resolver(
              toStandardSchemaV1(
                Type.Object({
                  results: Type.Array(
                    Type.Object(
                      {
                        type: Type.String({ description: 'The "type" of the given document.' }),
                        document: Type.Object(
                          {
                            title: Type.Optional(
                              Type.String({
                                description:
                                  'The primary name of the document (e.g. name, title, identifier, etc).',
                              }),
                            ),
                            text: Type.Optional(
                              Type.String({
                                description:
                                  'Free-form text of the document (e.g. description, content, etc).',
                              }),
                            ),
                            location: Type.Optional(
                              Type.String({
                                description:
                                  'The relative or absolute URL of the document (target when a search result is clicked).',
                              }),
                            ),
                          },
                          { description: 'The raw value of the document, as indexed.' },
                        ),
                        highlight: Type.Optional(
                          Type.Object(
                            {},
                            {
                              description:
                                'Optional result highlight. Useful for improving the search result\ndisplay/experience.',
                            },
                          ),
                        ),
                        rank: Type.Optional(
                          Type.Integer({
                            description:
                              'Optional result rank, where 1 is the first/top result returned. \nUseful for understanding search effectiveness in analytics.',
                          }),
                        ),
                      },
                      { additionalProperties: false },
                    ),
                  ),
                  nextPageCursor: Type.Optional(Type.String()),
                  previousPageCursor: Type.Optional(Type.String()),
                  numberOfResults: Type.Optional(Type.Integer()),
                }),
              ),
            ),
          },
        },
      },
      default: ErrorResponseResponse,
    },
    security: [{}, { JWT: [] }],
  }),
  validator(
    'query',
    toStandardSchemaV1(
      Type.Object({
        term: Type.Optional(Type.String({ default: '' })),
        filters: Type.Optional(JsonObjectSchema),
        types: Type.Optional(Type.Array(Type.String())),
        pageCursor: Type.Optional(Type.String()),
        pageLimit: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        unknown: Type.Optional(Type.Record(Type.String(), Type.Any())),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
