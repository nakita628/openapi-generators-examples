import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  CssTemplateRestApiGetSchema,
  CssTemplateRestApiGetListSchema,
  CssTemplateRestApiPostSchema,
  CssTemplateRestApiPutSchema,
  RelatedResponseSchemaSchema,
  _400Response,
  _401Response,
  _404Response,
  _422Response,
  _500Response,
} from '../components'

export const cssTemplateHandler = new Hono()
  .get(
    '/css_template/',
    describeRoute({
      description:
        'Get a list of CSS templates, use Rison or JSON query parameters for filtering, sorting, pagination and for selecting specific columns and metadata.',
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
                  'result?': type(CssTemplateRestApiGetListSchema)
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
      tags: ['CSS Templates'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/css_template/',
    describeRoute({
      description: 'Create a CSS template',
      responses: {
        '201': {
          content: {
            'application/json': {
              schema: resolver(type({ 'id?': 'string', 'result?': CssTemplateRestApiPostSchema })),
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
      tags: ['CSS Templates'],
    }),
    validator('json', CssTemplateRestApiPostSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/css_template/',
    describeRoute({
      description: 'Deletes multiple css templates in a bulk operation.',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(type({ 'message?': 'string' })) } },
          description: 'CSS templates bulk delete',
        },
        '401': _401Response,
        '404': _404Response,
        '422': _422Response,
        '500': _500Response,
      },
      security: [{ jwt: [] }],
      tags: ['CSS Templates'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/css_template/_info',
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
      tags: ['CSS Templates'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/css_template/related/:column_name',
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
      tags: ['CSS Templates'],
    }),
    validator('param', type({ column_name: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/css_template/:pk',
    describeRoute({
      description: 'Get a CSS template',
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
                  'result?': CssTemplateRestApiGetSchema,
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
      tags: ['CSS Templates'],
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
    '/css_template/:pk',
    describeRoute({
      description: 'Update a CSS template',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(type({ 'result?': CssTemplateRestApiPutSchema })),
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
      tags: ['CSS Templates'],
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
    validator('json', CssTemplateRestApiPutSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/css_template/:pk',
    describeRoute({
      description: 'Delete CSS template',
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
      tags: ['CSS Templates'],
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
