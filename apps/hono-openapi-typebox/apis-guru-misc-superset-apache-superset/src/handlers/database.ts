import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  DatabaseFunctionNamesResponseSchema,
  DatabaseRelatedObjectsResponseSchema,
  DatabaseRestApiGetSchema,
  DatabaseRestApiGetListSchema,
  DatabaseRestApiPostSchema,
  DatabaseRestApiPutSchema,
  DatabaseTestConnectionSchemaSchema,
  DatabaseValidateParametersSchemaSchema,
  SchemasResponseSchemaSchema,
  SelectStarResponseSchemaSchema,
  TableMetadataResponseSchemaSchema,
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

export const databaseHandler = new Hono()
  .get(
    '/database/',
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
                      Type.Array(DatabaseRestApiGetListSchema, {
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
      tags: ['Database'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/database/',
    describeRoute({
      description: 'Create a new Database.',
      responses: {
        '201': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    id: Type.Optional(Type.Number()),
                    result: Type.Optional(DatabaseRestApiPostSchema),
                  }),
                ),
              ),
            },
          },
          description: 'Database added',
        },
        '302': { description: 'Redirects to the current digest' },
        '400': _400Response,
        '401': _401Response,
        '404': _404Response,
        '500': _500Response,
      },
      security: [{ jwt: [] }],
      tags: ['Database'],
    }),
    validator('json', toStandardSchemaV1(DatabaseRestApiPostSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/database/_info',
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
      tags: ['Database'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/database/available/',
    describeRoute({
      description: 'Get names of databases currently available',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Array(
                    Type.Object({
                      available_drivers: Type.Optional(
                        Type.Array(Type.String(), {
                          description: 'Installed drivers for the engine',
                        }),
                      ),
                      default_driver: Type.Optional(
                        Type.String({ description: 'Default driver for the engine' }),
                      ),
                      engine: Type.Optional(
                        Type.String({ description: 'Name of the SQLAlchemy engine' }),
                      ),
                      name: Type.Optional(Type.String({ description: 'Name of the database' })),
                      parameters: Type.Optional(
                        Type.Object(
                          {},
                          { description: 'JSON schema defining the needed parameters' },
                        ),
                      ),
                      preferred: Type.Optional(
                        Type.Boolean({ description: 'Is the database preferred?' }),
                      ),
                      sqlalchemy_uri_placeholder: Type.Optional(
                        Type.String({ description: 'Example placeholder for the SQLAlchemy URI' }),
                      ),
                    }),
                  ),
                ),
              ),
            },
          },
          description: 'Database names',
        },
        '400': _400Response,
        '500': _500Response,
      },
      security: [{ jwt: [] }],
      tags: ['Database'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/database/export/',
    describeRoute({
      description: 'Download database(s) and associated dataset(s) as a zip file',
      responses: {
        '200': {
          content: { 'application/zip': { schema: resolver(toStandardSchemaV1(Type.String())) } },
          description: 'A zip file with database(s) and dataset(s) as YAML',
        },
        '401': _401Response,
        '404': _404Response,
        '500': _500Response,
      },
      security: [{ jwt: [] }],
      tags: ['Database'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/database/import/',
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
          description: 'Database import result',
        },
        '400': _400Response,
        '401': _401Response,
        '422': _422Response,
        '500': _500Response,
      },
      security: [{ jwt: [] }],
      tags: ['Database'],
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
  .post(
    '/database/test_connection',
    describeRoute({
      description: 'Tests a database connection',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(Type.Object({ message: Type.Optional(Type.String()) })),
              ),
            },
          },
          description: 'Database Test Connection',
        },
        '400': _400Response,
        '422': _422Response,
        '500': _500Response,
      },
      security: [{ jwt: [] }],
      tags: ['Database'],
    }),
    validator('json', toStandardSchemaV1(DatabaseTestConnectionSchemaSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/database/validate_parameters',
    describeRoute({
      description: 'Validates parameters used to connect to a database',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(Type.Object({ message: Type.Optional(Type.String()) })),
              ),
            },
          },
          description: 'Database Test Connection',
        },
        '400': _400Response,
        '422': _422Response,
        '500': _500Response,
      },
      security: [{ jwt: [] }],
      tags: ['Database'],
    }),
    validator('json', toStandardSchemaV1(DatabaseValidateParametersSchemaSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/database/:pk',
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
                    result: Type.Optional(DatabaseRestApiGetSchema),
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
      tags: ['Database'],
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
    '/database/:pk',
    describeRoute({
      description: 'Changes a Database.',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    id: Type.Optional(Type.Number()),
                    result: Type.Optional(DatabaseRestApiPutSchema),
                  }),
                ),
              ),
            },
          },
          description: 'Database changed',
        },
        '400': _400Response,
        '401': _401Response,
        '403': _403Response,
        '404': _404Response,
        '422': _422Response,
        '500': _500Response,
      },
      security: [{ jwt: [] }],
      tags: ['Database'],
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
    validator('json', toStandardSchemaV1(DatabaseRestApiPutSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/database/:pk',
    describeRoute({
      description: 'Deletes a Database.',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(Type.Object({ message: Type.Optional(Type.String()) })),
              ),
            },
          },
          description: 'Database deleted',
        },
        '401': _401Response,
        '403': _403Response,
        '404': _404Response,
        '422': _422Response,
        '500': _500Response,
      },
      security: [{ jwt: [] }],
      tags: ['Database'],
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
    '/database/:pk/function_names/',
    describeRoute({
      description: 'Get function names supported by a database',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(DatabaseFunctionNamesResponseSchema)),
            },
          },
          description: 'Query result',
        },
        '401': _401Response,
        '404': _404Response,
        '500': _500Response,
      },
      security: [{ jwt: [] }],
      tags: ['Database'],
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
    '/database/:pk/related_objects/',
    describeRoute({
      description: 'Get charts and dashboards count associated to a database',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(DatabaseRelatedObjectsResponseSchema)),
            },
          },
          description: 'Query result',
        },
        '401': _401Response,
        '404': _404Response,
        '500': _500Response,
      },
      security: [{ jwt: [] }],
      tags: ['Database'],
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
    '/database/:pk/schemas/',
    describeRoute({
      description: 'Get all schemas from a database',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(SchemasResponseSchemaSchema)),
            },
          },
          description: 'A List of all schemas from the database',
        },
        '400': _400Response,
        '401': _401Response,
        '404': _404Response,
        '500': _500Response,
      },
      security: [{ jwt: [] }],
      tags: ['Database'],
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
    '/database/:pk/select_star/:table_name/',
    describeRoute({
      description: 'Get database select star for table',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(SelectStarResponseSchemaSchema)),
            },
          },
          description: 'SQL statement for a select star for table',
        },
        '400': _400Response,
        '401': _401Response,
        '404': _404Response,
        '422': _422Response,
        '500': _500Response,
      },
      security: [{ jwt: [] }],
      tags: ['Database'],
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
          table_name: Type.String(),
        }),
      ),
    ),
    validator('query', toStandardSchemaV1(Type.Object({ schema_name: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/database/:pk/select_star/:table_name/:schema_name/',
    describeRoute({
      description: 'Get database select star for table',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(SelectStarResponseSchemaSchema)),
            },
          },
          description: 'SQL statement for a select star for table',
        },
        '400': _400Response,
        '401': _401Response,
        '404': _404Response,
        '422': _422Response,
        '500': _500Response,
      },
      security: [{ jwt: [] }],
      tags: ['Database'],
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
          table_name: Type.String(),
          schema_name: Type.String(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/database/:pk/table/:table_name/:schema_name/',
    describeRoute({
      description: 'Get database table metadata',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(TableMetadataResponseSchemaSchema)),
            },
          },
          description: 'Table metadata information',
        },
        '400': _400Response,
        '401': _401Response,
        '404': _404Response,
        '422': _422Response,
        '500': _500Response,
      },
      security: [{ jwt: [] }],
      tags: ['Database'],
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
          table_name: Type.String(),
          schema_name: Type.String(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
