import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'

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

export const suggestHandler = new Hono().get(
  '/suggest',
  describeRoute({
    description:
      'In NSIDC Search and the Arctic Data Explorer, this endpoint is queried whenever the user types into the search terms box, and the returned suggestions are displayed in a dropdown beneath the search terms box. The q parameter and returned JSON follow the specifications of the OpenSearch Suggestions 1.0 extension.',
    operationId: 'id',
    responses: {
      '200': {
        content: {
          'application/x-suggestions+json': { schema: resolver(toStandardSchemaV1(Type.String())) },
        },
        description: 'OK',
      },
      '400': { description: 'Bad request' },
      '500': { description: 'Internal server error' },
    },
    summary: 'Suggest search terms based on a partial query',
    tags: ['SwaggerDocs'],
  }),
  validator(
    'query',
    toStandardSchemaV1(
      Type.Object({
        q: Type.String(),
        source: Type.Optional(
          Type.Union([Type.Literal('NSIDC'), Type.Literal('ADE')], { default: 'NSIDC' }),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
