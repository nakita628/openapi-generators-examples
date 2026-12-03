import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { MediaSchema } from '../components'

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

export const rootHandler = new Hono().get(
  '/',
  describeRoute({
    description:
      'Retrieve information about multiple media items with the ability to search and paginate.',
    operationId: 'list-and-search-media-items',
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(
              toStandardSchemaV1(
                Type.Object({
                  _embedded: Type.Optional(
                    Type.Object(
                      { media: Type.Optional(Type.Array(MediaSchema)) },
                      {
                        description:
                          'A collection of media items. See [retrieve a media item](#retrieve-a-media-item) for a description of the returned fields',
                      },
                    ),
                  ),
                  _links: Type.Optional(
                    Type.Object({
                      first: Type.Optional(
                        Type.Object({
                          href: Type.Optional(
                            Type.String({
                              examples: [
                                '/v3/media?page_size=20&account_id=abcd1234&order=descending',
                              ],
                              default: '',
                            }),
                          ),
                        }),
                      ),
                      last: Type.Optional(
                        Type.Object({
                          href: Type.Optional(
                            Type.String({
                              examples: [
                                '/v3/media?page_size=20&account_id=abcd1234&order=descending',
                              ],
                              default: '',
                            }),
                          ),
                        }),
                      ),
                      self: Type.Optional(
                        Type.Object({
                          href: Type.Optional(
                            Type.String({
                              examples: [
                                '/v3/media?page_size=20&account_id=abcd1234&order=descending',
                              ],
                              default: '',
                            }),
                          ),
                        }),
                      ),
                    }),
                  ),
                  count: Type.Optional(
                    Type.Integer({
                      description: 'The total number of records returned by your request.',
                      examples: [1],
                      default: 0,
                    }),
                  ),
                  page_index: Type.Optional(
                    Type.Integer({
                      description: 'The `page_index` used in your request.',
                      examples: [0],
                      default: 0,
                    }),
                  ),
                  page_size: Type.Optional(
                    Type.Integer({
                      description: 'The amount of records returned in this response.',
                      examples: [20],
                      default: 0,
                    }),
                  ),
                }),
              ),
            ),
          },
        },
        description: 'Successfully retrieved',
      },
    },
    summary: 'List and search media items',
  }),
  validator(
    'query',
    toStandardSchemaV1(
      Type.Object({
        order: Type.Optional(
          Type.Union([Type.Literal('ascending'), Type.Literal('descending')], {
            examples: ['ascending'],
            default: 'descending',
          }),
        ),
        page_index: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        page_size: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '20' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        start_time: Type.Optional(
          Type.String({ examples: ['2020-01-01T14:00:00.000Z'], default: '1 week ago' }),
        ),
        end_time: Type.Optional(Type.String({ examples: ['2020-01-01T14:00:00.000Z'] })),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
