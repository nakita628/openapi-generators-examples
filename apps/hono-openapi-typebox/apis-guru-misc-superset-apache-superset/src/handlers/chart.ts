import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  ChartCacheScreenshotResponseSchemaSchema,
  ChartDataAsyncResponseSchemaSchema,
  ChartDataQueryContextSchemaSchema,
  ChartDataResponseSchemaSchema,
  ChartRestApiGetSchema,
  ChartRestApiGetListSchema,
  ChartRestApiPostSchema,
  ChartRestApiPutSchema,
  GetFavStarIdsSchemaSchema,
  RelatedResponseSchemaSchema,
  _400Response,
  _401Response,
  _403Response,
  _404Response,
  _422Response,
  _500Response,
} from '../components'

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

export const chartHandler = new Hono()
  .get(
    '/chart/',
    describeRoute({
      description:
        'Get a list of charts, use Rison or JSON query parameters for filtering, sorting, pagination and  for selecting specific columns and metadata.',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    count: Type.Optional(
                      Type.Number({ description: 'The total record count on the backend' }),
                    ),
                    description_columns: Type.Optional(
                      Type.Object({
                        column_name: Type.Optional(
                          Type.String({
                            description:
                              'The description for the column name. Will be translated by babel',
                            examples: ['A Nice description for the column'],
                          }),
                        ),
                      }),
                    ),
                    ids: Type.Optional(
                      Type.Array(Type.String(), {
                        description: "A list of item ids, useful when you don't know the column id",
                      }),
                    ),
                    label_columns: Type.Optional(
                      Type.Object({
                        column_name: Type.Optional(
                          Type.String({
                            description:
                              'The label for the column name. Will be translated by babel',
                            examples: ['A Nice label for the column'],
                          }),
                        ),
                      }),
                    ),
                    list_columns: Type.Optional(
                      Type.Array(Type.String(), { description: 'A list of columns' }),
                    ),
                    list_title: Type.Optional(
                      Type.String({
                        description: 'A title to render. Will be translated by babel',
                        examples: ['List Items'],
                      }),
                    ),
                    order_columns: Type.Optional(
                      Type.Array(Type.String(), {
                        description: 'A list of allowed columns to sort',
                      }),
                    ),
                    result: Type.Optional(
                      Type.Array(ChartRestApiGetListSchema, {
                        description: 'The result from the get list query',
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
          description: 'Items from Model',
        },
        '400': _400Response,
        '401': _401Response,
        '422': _422Response,
        '500': _500Response,
      },
      security: [{ jwt: [] }],
      tags: ['Charts'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/chart/',
    describeRoute({
      description: 'Create a new Chart.',
      responses: {
        '201': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    id: Type.Optional(Type.Number()),
                    result: Type.Optional(ChartRestApiPostSchema),
                  }),
                ),
              ),
            },
          },
          description: 'Chart added',
        },
        '400': _400Response,
        '401': _401Response,
        '422': _422Response,
        '500': _500Response,
      },
      security: [{ jwt: [] }],
      tags: ['Charts'],
    }),
    validator('json', toStandardSchemaV1(ChartRestApiPostSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/chart/',
    describeRoute({
      description: 'Deletes multiple Charts in a bulk operation.',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(Type.Object({ message: Type.Optional(Type.String()) })),
              ),
            },
          },
          description: 'Charts bulk delete',
        },
        '401': _401Response,
        '403': _403Response,
        '404': _404Response,
        '422': _422Response,
        '500': _500Response,
      },
      security: [{ jwt: [] }],
      tags: ['Charts'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/chart/_info',
    describeRoute({
      description: 'Several metadata information about chart API endpoints.',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    add_columns: Type.Optional(Type.Object({})),
                    edit_columns: Type.Optional(Type.Object({})),
                    filters: Type.Optional(
                      Type.Object({
                        column_name: Type.Optional(
                          Type.Array(
                            Type.Object({
                              name: Type.Optional(
                                Type.String({
                                  description: 'The filter name. Will be translated by babel',
                                }),
                              ),
                              operator: Type.Optional(
                                Type.String({
                                  description: 'The filter operation key to use on list filters',
                                }),
                              ),
                            }),
                          ),
                        ),
                      }),
                    ),
                    permissions: Type.Optional(
                      Type.Array(Type.String(), {
                        description: 'The user permissions for this API resource',
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
          description: 'Item from Model',
        },
        '400': _400Response,
        '401': _401Response,
        '422': _422Response,
        '500': _500Response,
      },
      security: [{ jwt: [] }],
      tags: ['Charts'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/chart/data',
    describeRoute({
      description:
        'Takes a query context constructed in the client and returns payload data response for the given query.',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ChartDataResponseSchemaSchema)),
            },
          },
          description: 'Query result',
        },
        '202': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ChartDataAsyncResponseSchemaSchema)),
            },
          },
          description: 'Async job details',
        },
        '400': _400Response,
        '401': _401Response,
        '500': _500Response,
      },
      security: [{ jwt: [] }],
      tags: ['Charts'],
    }),
    validator('json', toStandardSchemaV1(ChartDataQueryContextSchemaSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/chart/data/:cache_key',
    describeRoute({
      description:
        'Takes a query context cache key and returns payload data response for the given query.',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ChartDataResponseSchemaSchema)),
            },
          },
          description: 'Query result',
        },
        '400': _400Response,
        '401': _401Response,
        '404': _404Response,
        '422': _422Response,
        '500': _500Response,
      },
      security: [{ jwt: [] }],
      tags: ['Charts'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ cache_key: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/chart/export/',
    describeRoute({
      description: 'Exports multiple charts and downloads them as YAML files',
      responses: {
        '200': {
          content: { 'application/zip': { schema: resolver(toStandardSchemaV1(Type.String())) } },
          description: 'A zip file with chart(s), dataset(s) and database(s) as YAML',
        },
        '400': _400Response,
        '401': _401Response,
        '404': _404Response,
        '500': _500Response,
      },
      security: [{ jwt: [] }],
      tags: ['Charts'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/chart/favorite_status/',
    describeRoute({
      description: 'Check favorited dashboards for current user',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(GetFavStarIdsSchemaSchema)) },
          },
          description: 'None',
        },
        '400': _400Response,
        '401': _401Response,
        '404': _404Response,
        '500': _500Response,
      },
      security: [{ jwt: [] }],
      tags: ['Charts'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/chart/import/',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(Type.Object({ message: Type.Optional(Type.String()) })),
              ),
            },
          },
          description: 'Chart import result',
        },
        '400': _400Response,
        '401': _401Response,
        '422': _422Response,
        '500': _500Response,
      },
      security: [{ jwt: [] }],
      tags: ['Charts'],
    }),
    validator(
      'form',
      toStandardSchemaV1(
        Type.Object({
          formData: Type.Optional(Type.String({ description: 'upload file (ZIP)' })),
          overwrite: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          passwords: Type.Optional(
            Type.String({ description: 'JSON map of passwords for each file' }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/chart/related/:column_name',
    describeRoute({
      description:
        'Get a list of all possible owners for a chart. Use `owners` has the `column_name` parameter',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(RelatedResponseSchemaSchema)),
            },
          },
          description: 'Related column data',
        },
        '400': _400Response,
        '401': _401Response,
        '404': _404Response,
        '500': _500Response,
      },
      security: [{ jwt: [] }],
      tags: ['Charts'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ column_name: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/chart/:pk',
    describeRoute({
      description: 'Get a chart detail information.',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    description_columns: Type.Optional(
                      Type.Object({
                        column_name: Type.Optional(
                          Type.String({
                            description:
                              'The description for the column name. Will be translated by babel',
                            examples: ['A Nice description for the column'],
                          }),
                        ),
                      }),
                    ),
                    id: Type.Optional(Type.String({ description: 'The item id' })),
                    label_columns: Type.Optional(
                      Type.Object({
                        column_name: Type.Optional(
                          Type.String({
                            description:
                              'The label for the column name. Will be translated by babel',
                            examples: ['A Nice label for the column'],
                          }),
                        ),
                      }),
                    ),
                    result: Type.Optional(ChartRestApiGetSchema),
                    show_columns: Type.Optional(
                      Type.Array(Type.String(), { description: 'A list of columns' }),
                    ),
                    show_title: Type.Optional(
                      Type.String({
                        description: 'A title to render. Will be translated by babel',
                        examples: ['Show Item Details'],
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
          description: 'Item from Model',
        },
        '400': _400Response,
        '401': _401Response,
        '404': _404Response,
        '422': _422Response,
        '500': _500Response,
      },
      security: [{ jwt: [] }],
      tags: ['Charts'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          pk: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/chart/:pk',
    describeRoute({
      description: 'Changes a Chart.',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    id: Type.Optional(Type.Number()),
                    result: Type.Optional(ChartRestApiPutSchema),
                  }),
                ),
              ),
            },
          },
          description: 'Chart changed',
        },
        '400': _400Response,
        '401': _401Response,
        '403': _403Response,
        '404': _404Response,
        '422': _422Response,
        '500': _500Response,
      },
      security: [{ jwt: [] }],
      tags: ['Charts'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          pk: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(ChartRestApiPutSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/chart/:pk',
    describeRoute({
      description: 'Deletes a Chart.',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(Type.Object({ message: Type.Optional(Type.String()) })),
              ),
            },
          },
          description: 'Chart delete',
        },
        '401': _401Response,
        '403': _403Response,
        '404': _404Response,
        '422': _422Response,
        '500': _500Response,
      },
      security: [{ jwt: [] }],
      tags: ['Charts'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          pk: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/chart/:pk/cache_screenshot/',
    describeRoute({
      description: 'Compute and cache a screenshot.',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ChartCacheScreenshotResponseSchemaSchema)),
            },
          },
          description: 'Chart async result',
        },
        '302': { description: 'Redirects to the current digest' },
        '400': _400Response,
        '401': _401Response,
        '404': _404Response,
        '500': _500Response,
      },
      security: [{ jwt: [] }],
      tags: ['Charts'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          pk: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/chart/:pk/data/',
    describeRoute({
      description:
        'Takes a chart ID and uses the query context stored when the chart was saved to return payload data response.',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ChartDataResponseSchemaSchema)),
            },
          },
          description: 'Query result',
        },
        '202': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ChartDataAsyncResponseSchemaSchema)),
            },
          },
          description: 'Async job details',
        },
        '400': _400Response,
        '401': _401Response,
        '500': _500Response,
      },
      security: [{ jwt: [] }],
      tags: ['Charts'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          pk: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({ format: Type.Optional(Type.String()), type: Type.Optional(Type.String()) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/chart/:pk/screenshot/:digest/',
    describeRoute({
      description: 'Get a computed screenshot from cache.',
      responses: {
        '200': {
          content: { 'image/*': { schema: resolver(toStandardSchemaV1(Type.String())) } },
          description: 'Chart thumbnail image',
        },
        '302': { description: 'Redirects to the current digest' },
        '400': _400Response,
        '401': _401Response,
        '404': _404Response,
        '500': _500Response,
      },
      security: [{ jwt: [] }],
      tags: ['Charts'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          pk: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          digest: Type.String(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/chart/:pk/thumbnail/:digest/',
    describeRoute({
      description: 'Compute or get already computed chart thumbnail from cache.',
      responses: {
        '200': {
          content: { 'image/*': { schema: resolver(toStandardSchemaV1(Type.String())) } },
          description: 'Chart thumbnail image',
        },
        '302': { description: 'Redirects to the current digest' },
        '400': _400Response,
        '401': _401Response,
        '404': _404Response,
        '500': _500Response,
      },
      security: [{ jwt: [] }],
      tags: ['Charts'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          pk: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          digest: Type.String(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
