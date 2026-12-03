import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
                z.object({
                  count: z
                    .number()
                    .meta({ description: 'The total record count on the backend' })
                    .exactOptional(),
                  description_columns: z
                    .object({
                      column_name: z
                        .string()
                        .meta({
                          description:
                            'The description for the column name. Will be translated by babel',
                          examples: ['A Nice description for the column'],
                        })
                        .exactOptional(),
                    })
                    .exactOptional(),
                  ids: z
                    .array(z.string())
                    .meta({
                      description: "A list of item ids, useful when you don't know the column id",
                    })
                    .exactOptional(),
                  label_columns: z
                    .object({
                      column_name: z
                        .string()
                        .meta({
                          description: 'The label for the column name. Will be translated by babel',
                          examples: ['A Nice label for the column'],
                        })
                        .exactOptional(),
                    })
                    .exactOptional(),
                  list_columns: z
                    .array(z.string())
                    .meta({ description: 'A list of columns' })
                    .exactOptional(),
                  list_title: z
                    .string()
                    .meta({
                      description: 'A title to render. Will be translated by babel',
                      examples: ['List Items'],
                    })
                    .exactOptional(),
                  order_columns: z
                    .array(z.string())
                    .meta({ description: 'A list of allowed columns to sort' })
                    .exactOptional(),
                  result: z
                    .array(DatabaseRestApiGetListSchema)
                    .meta({ description: 'The result from the get list query' })
                    .exactOptional(),
                }),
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
                z.object({
                  id: z.number().exactOptional(),
                  result: DatabaseRestApiPostSchema.exactOptional(),
                }),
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
    validator('json', DatabaseRestApiPostSchema),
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
                z.object({
                  add_columns: z.object({}).exactOptional(),
                  edit_columns: z.object({}).exactOptional(),
                  filters: z
                    .object({
                      column_name: z
                        .array(
                          z.object({
                            name: z
                              .string()
                              .meta({ description: 'The filter name. Will be translated by babel' })
                              .exactOptional(),
                            operator: z
                              .string()
                              .meta({
                                description: 'The filter operation key to use on list filters',
                              })
                              .exactOptional(),
                          }),
                        )
                        .exactOptional(),
                    })
                    .exactOptional(),
                  permissions: z
                    .array(z.string())
                    .meta({ description: 'The user permissions for this API resource' })
                    .exactOptional(),
                }),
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
                z.array(
                  z.object({
                    available_drivers: z
                      .array(z.string())
                      .meta({ description: 'Installed drivers for the engine' })
                      .exactOptional(),
                    default_driver: z
                      .string()
                      .meta({ description: 'Default driver for the engine' })
                      .exactOptional(),
                    engine: z
                      .string()
                      .meta({ description: 'Name of the SQLAlchemy engine' })
                      .exactOptional(),
                    name: z.string().meta({ description: 'Name of the database' }).exactOptional(),
                    parameters: z
                      .object({})
                      .meta({ description: 'JSON schema defining the needed parameters' })
                      .exactOptional(),
                    preferred: z
                      .boolean()
                      .meta({ description: 'Is the database preferred?' })
                      .exactOptional(),
                    sqlalchemy_uri_placeholder: z
                      .string()
                      .meta({ description: 'Example placeholder for the SQLAlchemy URI' })
                      .exactOptional(),
                  }),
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
          content: { 'application/zip': { schema: resolver(z.file()) } },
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
              schema: resolver(z.object({ message: z.string().exactOptional() })),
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
      z.object({
        formData: z.file().meta({ description: 'upload file (ZIP)' }).exactOptional(),
        overwrite: z
          .stringbool()
          .meta({ description: 'overwrite existing databases?' })
          .exactOptional(),
        passwords: z
          .string()
          .meta({ description: 'JSON map of passwords for each file' })
          .exactOptional(),
      }),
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
              schema: resolver(z.object({ message: z.string().exactOptional() })),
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
    validator('json', DatabaseTestConnectionSchemaSchema),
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
              schema: resolver(z.object({ message: z.string().exactOptional() })),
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
    validator('json', DatabaseValidateParametersSchemaSchema),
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
                z.object({
                  description_columns: z
                    .object({
                      column_name: z
                        .string()
                        .meta({
                          description:
                            'The description for the column name. Will be translated by babel',
                          examples: ['A Nice description for the column'],
                        })
                        .exactOptional(),
                    })
                    .exactOptional(),
                  id: z.string().meta({ description: 'The item id' }).exactOptional(),
                  label_columns: z
                    .object({
                      column_name: z
                        .string()
                        .meta({
                          description: 'The label for the column name. Will be translated by babel',
                          examples: ['A Nice label for the column'],
                        })
                        .exactOptional(),
                    })
                    .exactOptional(),
                  result: DatabaseRestApiGetSchema.exactOptional(),
                  show_columns: z
                    .array(z.string())
                    .meta({ description: 'A list of columns' })
                    .exactOptional(),
                  show_title: z
                    .string()
                    .meta({
                      description: 'A title to render. Will be translated by babel',
                      examples: ['Show Item Details'],
                    })
                    .exactOptional(),
                }),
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
      z.object({
        pk: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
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
                z.object({
                  id: z.number().exactOptional(),
                  result: DatabaseRestApiPutSchema.exactOptional(),
                }),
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
      z.object({
        pk: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    validator('json', DatabaseRestApiPutSchema),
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
              schema: resolver(z.object({ message: z.string().exactOptional() })),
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
      z.object({
        pk: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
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
            'application/json': { schema: resolver(DatabaseFunctionNamesResponseSchema) },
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
      z.object({
        pk: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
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
            'application/json': { schema: resolver(DatabaseRelatedObjectsResponseSchema) },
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
      z.object({
        pk: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/database/:pk/schemas/',
    describeRoute({
      description: 'Get all schemas from a database',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(SchemasResponseSchemaSchema) } },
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
      z.object({
        pk: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/database/:pk/select_star/:table_name/',
    describeRoute({
      description: 'Get database select star for table',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(SelectStarResponseSchemaSchema) } },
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
      z.object({
        pk: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        table_name: z.string(),
      }),
    ),
    validator('query', z.object({ schema_name: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/database/:pk/select_star/:table_name/:schema_name/',
    describeRoute({
      description: 'Get database select star for table',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(SelectStarResponseSchemaSchema) } },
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
      z.object({
        pk: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        table_name: z.string(),
        schema_name: z.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/database/:pk/table/:table_name/:schema_name/',
    describeRoute({
      description: 'Get database table metadata',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(TableMetadataResponseSchemaSchema) } },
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
      z.object({
        pk: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        table_name: z.string(),
        schema_name: z.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
