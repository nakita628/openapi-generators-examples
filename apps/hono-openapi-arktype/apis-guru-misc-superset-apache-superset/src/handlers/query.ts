import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  DistincResponseSchemaSchema,
  QueryRestApiGetSchema,
  QueryRestApiGetListSchema,
  RelatedResponseSchemaSchema,
  _400Response,
  _401Response,
  _404Response,
  _422Response,
  _500Response,
} from '../components'

export const queryHandler = new Hono()
  .get(
    '/query/',
    describeRoute({
      description:
        'Get a list of queries, use Rison or JSON query parameters for filtering, sorting, pagination and  for selecting specific columns and metadata.',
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
                  'result?': type(QueryRestApiGetListSchema)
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
  .get(
    '/query/distinct/:column_name',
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
    '/query/related/:column_name',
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
    '/query/:pk',
    describeRoute({
      description: 'Get query detail information.',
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
                  'result?': QueryRestApiGetSchema,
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
