import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
                  'result?': type(DatasetRestApiGetListSchema)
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
              schema: resolver(type({ 'id?': 'number', 'result?': DatasetRestApiPostSchema })),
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
    validator('json', DatasetRestApiPostSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/dataset/',
    describeRoute({
      description: 'Deletes multiple Datasets in a bulk operation.',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(type({ 'message?': 'string' })) } },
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
      tags: ['Datasets'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/dataset/distinct/:column_name',
    describeRoute({
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(DistincResponseSchemaSchema) } },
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
    validator('param', type({ column_name: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/dataset/export/',
    describeRoute({
      description: 'Exports multiple datasets and downloads them as YAML files',
      responses: {
        '200': {
          content: { 'text/plain': { schema: resolver(type('string')) } },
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
          content: { 'application/json': { schema: resolver(type({ 'message?': 'string' })) } },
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
      type({
        'formData?': type('File').describe('upload file (ZIP or YAML)'),
        'overwrite?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe('overwrite existing datasets?'),
        'passwords?': type('string').describe('JSON map of passwords for each file'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/dataset/related/:column_name',
    describeRoute({
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(RelatedResponseSchemaSchema) } },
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
    validator('param', type({ column_name: 'string' })),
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
                  'result?': DatasetRestApiGetSchema,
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
      tags: ['Datasets'],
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
    '/dataset/:pk',
    describeRoute({
      description: 'Changes a Dataset',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(type({ 'id?': 'number', 'result?': DatasetRestApiPutSchema })),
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
      type({
        pk: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator(
      'query',
      type({
        'override_columns?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    validator('json', DatasetRestApiPutSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/dataset/:pk',
    describeRoute({
      description: 'Deletes a Dataset',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(type({ 'message?': 'string' })) } },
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
      type({
        pk: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/dataset/:pk/column/:column_id',
    describeRoute({
      description: 'Delete a Dataset column',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(type({ 'message?': 'string' })) } },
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
      type({
        pk: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        column_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/dataset/:pk/metric/:metric_id',
    describeRoute({
      description: 'Delete a Dataset metric',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(type({ 'message?': 'string' })) } },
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
      type({
        pk: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        metric_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/dataset/:pk/refresh',
    describeRoute({
      description: 'Refreshes and updates columns of a dataset',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(type({ 'message?': 'string' })) } },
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
    '/dataset/:pk/related_objects',
    describeRoute({
      description: 'Get charts and dashboards count associated to a dataset',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(DatasetRelatedObjectsResponseSchema) },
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
      type({
        pk: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
