import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
                type({
                  'count?': type('number').describe('The total record count on the backend'),
                  'description_columns?': type({
                    'column_name?': type('string').describe(
                      'The description for the column name. Will be translated by babel',
                    ),
                  }),
                  'ids?': type('string[]').describe(
                    "A list of item ids, useful when you don't know the column id",
                  ),
                  'label_columns?': type({
                    'column_name?': type('string').describe(
                      'The label for the column name. Will be translated by babel',
                    ),
                  }),
                  'list_columns?': type('string[]').describe('A list of columns'),
                  'list_title?': type('string').describe(
                    'A title to render. Will be translated by babel',
                  ),
                  'order_columns?': type('string[]').describe('A list of allowed columns to sort'),
                  'result?': type(DatabaseRestApiGetListSchema)
                    .array()
                    .describe('The result from the get list query'),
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
              schema: resolver(type({ 'id?': 'number', 'result?': DatabaseRestApiPostSchema })),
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
                type({
                  'add_columns?': type({}),
                  'edit_columns?': type({}),
                  'filters?': type({
                    'column_name?': type(
                      type({
                        'name?': type('string').describe(
                          'The filter name. Will be translated by babel',
                        ),
                        'operator?': type('string').describe(
                          'The filter operation key to use on list filters',
                        ),
                      }),
                    ).array(),
                  }),
                  'permissions?': type('string[]').describe(
                    'The user permissions for this API resource',
                  ),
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
                type(
                  type({
                    'available_drivers?': type('string[]').describe(
                      'Installed drivers for the engine',
                    ),
                    'default_driver?': type('string').describe('Default driver for the engine'),
                    'engine?': type('string').describe('Name of the SQLAlchemy engine'),
                    'name?': type('string').describe('Name of the database'),
                    'parameters?': type({}).describe('JSON schema defining the needed parameters'),
                    'preferred?': type('boolean').describe('Is the database preferred?'),
                    'sqlalchemy_uri_placeholder?': type('string').describe(
                      'Example placeholder for the SQLAlchemy URI',
                    ),
                  }),
                ).array(),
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
          content: { 'application/zip': { schema: resolver(type('File')) } },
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
          content: { 'application/json': { schema: resolver(type({ 'message?': 'string' })) } },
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
      type({
        'formData?': type('File').describe('upload file (ZIP)'),
        'overwrite?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe('overwrite existing databases?'),
        'passwords?': type('string').describe('JSON map of passwords for each file'),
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
          content: { 'application/json': { schema: resolver(type({ 'message?': 'string' })) } },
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
          content: { 'application/json': { schema: resolver(type({ 'message?': 'string' })) } },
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
                type({
                  'description_columns?': type({
                    'column_name?': type('string').describe(
                      'The description for the column name. Will be translated by babel',
                    ),
                  }),
                  'id?': type('string').describe('The item id'),
                  'label_columns?': type({
                    'column_name?': type('string').describe(
                      'The label for the column name. Will be translated by babel',
                    ),
                  }),
                  'result?': DatabaseRestApiGetSchema,
                  'show_columns?': type('string[]').describe('A list of columns'),
                  'show_title?': type('string').describe(
                    'A title to render. Will be translated by babel',
                  ),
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
      type({
        pk: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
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
              schema: resolver(type({ 'id?': 'number', 'result?': DatabaseRestApiPutSchema })),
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
      type({
        pk: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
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
          content: { 'application/json': { schema: resolver(type({ 'message?': 'string' })) } },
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
      type({
        pk: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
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
      type({
        pk: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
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
      type({
        pk: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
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
      type({
        pk: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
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
      type({
        pk: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        table_name: 'string',
      }),
    ),
    validator('query', type({ schema_name: 'string' })),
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
      type({
        pk: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        table_name: 'string',
        schema_name: 'string',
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
      type({
        pk: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        table_name: 'string',
        schema_name: 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
