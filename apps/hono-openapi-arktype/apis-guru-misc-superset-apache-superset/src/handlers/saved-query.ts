import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  DistincResponseSchemaSchema,
  RelatedResponseSchemaSchema,
  SavedQueryRestApiGetSchema,
  SavedQueryRestApiGetListSchema,
  SavedQueryRestApiPostSchema,
  SavedQueryRestApiPutSchema,
  _400Response,
  _401Response,
  _404Response,
  _422Response,
  _500Response,
} from '../components'

export const savedQueryHandler = new Hono()
  .get(
    '/saved_query/',
    describeRoute({
      description:
        'Get a list of saved queries, use Rison or JSON query parameters for filtering, sorting, pagination and for selecting specific columns and metadata.',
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
                  'result?': type(SavedQueryRestApiGetListSchema)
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
      tags: ['Queries'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/saved_query/',
    describeRoute({
      description: 'Create a saved query',
      responses: {
        '201': {
          content: {
            'application/json': {
              schema: resolver(type({ 'id?': 'string', 'result?': SavedQueryRestApiPostSchema })),
            },
          },
          description: 'Item inserted',
        },
        '400': _400Response,
        '401': _401Response,
        '422': _422Response,
        '500': _500Response,
      },
      security: [{ jwt: [] }],
      tags: ['Queries'],
    }),
    validator('json', SavedQueryRestApiPostSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/saved_query/',
    describeRoute({
      description: 'Deletes multiple saved queries in a bulk operation.',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(type({ 'message?': 'string' })) } },
          description: 'Saved queries bulk delete',
        },
        '401': _401Response,
        '404': _404Response,
        '422': _422Response,
        '500': _500Response,
      },
      security: [{ jwt: [] }],
      tags: ['Queries'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/saved_query/_info',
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
      tags: ['Queries'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/saved_query/distinct/:column_name',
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
      tags: ['Queries'],
    }),
    validator('param', type({ column_name: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/saved_query/export/',
    describeRoute({
      description: 'Exports multiple saved queries and downloads them as YAML files',
      responses: {
        '200': {
          content: { 'application/zip': { schema: resolver(type('File')) } },
          description: 'A zip file with saved query(ies) and database(s) as YAML',
        },
        '400': _400Response,
        '401': _401Response,
        '404': _404Response,
        '500': _500Response,
      },
      security: [{ jwt: [] }],
      tags: ['Queries'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/saved_query/import/',
    describeRoute({
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(type({ 'message?': 'string' })) } },
          description: 'Saved Query import result',
        },
        '400': _400Response,
        '401': _401Response,
        '422': _422Response,
        '500': _500Response,
      },
      security: [{ jwt: [] }],
      tags: ['Queries'],
    }),
    validator(
      'form',
      type({
        'formData?': type('File').describe('upload file (ZIP)'),
        'overwrite?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe('overwrite existing saved queries?'),
        'passwords?': type('string').describe('JSON map of passwords for each file'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/saved_query/related/:column_name',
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
      tags: ['Queries'],
    }),
    validator('param', type({ column_name: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/saved_query/:pk',
    describeRoute({
      description: 'Get a saved query',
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
                  'result?': SavedQueryRestApiGetSchema,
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
      tags: ['Queries'],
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
    '/saved_query/:pk',
    describeRoute({
      description: 'Update a saved query',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(type({ 'result?': SavedQueryRestApiPutSchema })),
            },
          },
          description: 'Item changed',
        },
        '400': _400Response,
        '401': _401Response,
        '404': _404Response,
        '422': _422Response,
        '500': _500Response,
      },
      security: [{ jwt: [] }],
      tags: ['Queries'],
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
    validator('json', SavedQueryRestApiPutSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/saved_query/:pk',
    describeRoute({
      description: 'Delete saved query',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(type({ 'message?': 'string' })) } },
          description: 'Item deleted',
        },
        '404': _404Response,
        '422': _422Response,
        '500': _500Response,
      },
      security: [{ jwt: [] }],
      tags: ['Queries'],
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
