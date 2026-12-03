import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  DatasetRelatedObjectsResponseSchema,
  DatasetRestApiGetSchema,
  DatasetRestApiGetListSchema,
  DatasetRestApiPostSchema,
  DatasetRestApiPutSchema,
  DistincResponseSchemaSchema,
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

export const datasetHandler = new Hono()
  .get(
    '/dataset/',
    describeRoute({
      description: 'Get a list of models',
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
                      Type.Array(DatasetRestApiGetListSchema, {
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
      tags: ['Datasets'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/dataset/',
    describeRoute({
      description: 'Create a new Dataset',
      responses: {
        '201': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    id: Type.Optional(Type.Number()),
                    result: Type.Optional(DatasetRestApiPostSchema),
                  }),
                ),
              ),
            },
          },
          description: 'Dataset added',
        },
        '400': _400Response,
        '401': _401Response,
        '422': _422Response,
        '500': _500Response,
      },
      security: [{ jwt: [] }],
      tags: ['Datasets'],
    }),
    validator('json', toStandardSchemaV1(DatasetRestApiPostSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/dataset/',
    describeRoute({
      description: 'Deletes multiple Datasets in a bulk operation.',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(Type.Object({ message: Type.Optional(Type.String()) })),
              ),
            },
          },
          description: 'Dataset bulk delete',
        },
        '400': _400Response,
        '401': _401Response,
        '403': _403Response,
        '404': _404Response,
        '422': _422Response,
        '500': _500Response,
      },
      security: [{ jwt: [] }],
      tags: ['Datasets'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/dataset/_info',
    describeRoute({
      description: 'Get metadata information about this API resource',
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
      tags: ['Datasets'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/dataset/distinct/:column_name',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(DistincResponseSchemaSchema)),
            },
          },
          description: 'Distinct field data',
        },
        '400': _400Response,
        '401': _401Response,
        '404': _404Response,
        '500': _500Response,
      },
      security: [{ jwt: [] }],
      tags: ['Datasets'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ column_name: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/dataset/export/',
    describeRoute({
      description: 'Exports multiple datasets and downloads them as YAML files',
      responses: {
        '200': {
          content: { 'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) } },
          description: 'Dataset export',
        },
        '400': _400Response,
        '401': _401Response,
        '404': _404Response,
        '500': _500Response,
      },
      security: [{ jwt: [] }],
      tags: ['Datasets'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/dataset/import/',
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
          description: 'Dataset import result',
        },
        '400': _400Response,
        '401': _401Response,
        '422': _422Response,
        '500': _500Response,
      },
      security: [{ jwt: [] }],
      tags: ['Datasets'],
    }),
    validator(
      'form',
      toStandardSchemaV1(
        Type.Object({
          formData: Type.Optional(Type.String({ description: 'upload file (ZIP or YAML)' })),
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
    '/dataset/related/:column_name',
    describeRoute({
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
      tags: ['Datasets'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ column_name: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/dataset/:pk',
    describeRoute({
      description: 'Get an item model',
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
                    result: Type.Optional(DatasetRestApiGetSchema),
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
      tags: ['Datasets'],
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
    '/dataset/:pk',
    describeRoute({
      description: 'Changes a Dataset',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    id: Type.Optional(Type.Number()),
                    result: Type.Optional(DatasetRestApiPutSchema),
                  }),
                ),
              ),
            },
          },
          description: 'Dataset changed',
        },
        '400': _400Response,
        '401': _401Response,
        '403': _403Response,
        '404': _404Response,
        '422': _422Response,
        '500': _500Response,
      },
      security: [{ jwt: [] }],
      tags: ['Datasets'],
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
        Type.Object({
          override_columns: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(DatasetRestApiPutSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/dataset/:pk',
    describeRoute({
      description: 'Deletes a Dataset',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(Type.Object({ message: Type.Optional(Type.String()) })),
              ),
            },
          },
          description: 'Dataset delete',
        },
        '401': _401Response,
        '403': _403Response,
        '404': _404Response,
        '422': _422Response,
        '500': _500Response,
      },
      security: [{ jwt: [] }],
      tags: ['Datasets'],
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
  .delete(
    '/dataset/:pk/column/:column_id',
    describeRoute({
      description: 'Delete a Dataset column',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(Type.Object({ message: Type.Optional(Type.String()) })),
              ),
            },
          },
          description: 'Column deleted',
        },
        '401': _401Response,
        '403': _403Response,
        '404': _404Response,
        '422': _422Response,
        '500': _500Response,
      },
      security: [{ jwt: [] }],
      tags: ['Datasets'],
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
          column_id: Codec(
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
  .delete(
    '/dataset/:pk/metric/:metric_id',
    describeRoute({
      description: 'Delete a Dataset metric',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(Type.Object({ message: Type.Optional(Type.String()) })),
              ),
            },
          },
          description: 'Metric deleted',
        },
        '401': _401Response,
        '403': _403Response,
        '404': _404Response,
        '422': _422Response,
        '500': _500Response,
      },
      security: [{ jwt: [] }],
      tags: ['Datasets'],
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
          metric_id: Codec(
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
    '/dataset/:pk/refresh',
    describeRoute({
      description: 'Refreshes and updates columns of a dataset',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(Type.Object({ message: Type.Optional(Type.String()) })),
              ),
            },
          },
          description: 'Dataset delete',
        },
        '401': _401Response,
        '403': _403Response,
        '404': _404Response,
        '422': _422Response,
        '500': _500Response,
      },
      security: [{ jwt: [] }],
      tags: ['Datasets'],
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
    '/dataset/:pk/related_objects',
    describeRoute({
      description: 'Get charts and dashboards count associated to a dataset',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(DatasetRelatedObjectsResponseSchema)),
            },
          },
          description: 'Query result',
        },
        '401': _401Response,
        '404': _404Response,
        '500': _500Response,
      },
      security: [{ jwt: [] }],
      tags: ['Datasets'],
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
