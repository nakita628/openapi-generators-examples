import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  LogRestApiGetSchema,
  LogRestApiGetListSchema,
  LogRestApiPostSchema,
  _400Response,
  _401Response,
  _404Response,
  _422Response,
  _500Response,
} from '../components'

export const logHandler = new Hono()
  .get(
    '/log/',
    describeRoute({
      description: 'Get a list of models',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                v.partial(
                  v.object({
                    count: v.pipe(
                      v.number(),
                      v.description('The total record count on the backend'),
                    ),
                    description_columns: v.partial(
                      v.object({
                        column_name: v.pipe(
                          v.string(),
                          v.description(
                            'The description for the column name. Will be translated by babel',
                          ),
                          v.metadata({ examples: ['A Nice description for the column'] }),
                        ),
                      }),
                    ),
                    ids: v.pipe(
                      v.array(v.string()),
                      v.description("A list of item ids, useful when you don't know the column id"),
                    ),
                    label_columns: v.partial(
                      v.object({
                        column_name: v.pipe(
                          v.string(),
                          v.description(
                            'The label for the column name. Will be translated by babel',
                          ),
                          v.metadata({ examples: ['A Nice label for the column'] }),
                        ),
                      }),
                    ),
                    list_columns: v.pipe(v.array(v.string()), v.description('A list of columns')),
                    list_title: v.pipe(
                      v.string(),
                      v.description('A title to render. Will be translated by babel'),
                      v.metadata({ examples: ['List Items'] }),
                    ),
                    order_columns: v.pipe(
                      v.array(v.string()),
                      v.description('A list of allowed columns to sort'),
                    ),
                    result: v.pipe(
                      v.array(LogRestApiGetListSchema),
                      v.description('The result from the get list query'),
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
      tags: ['LogRestApi'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/log/',
    describeRoute({
      responses: {
        '201': {
          content: {
            'application/json': {
              schema: resolver(
                v.partial(v.object({ id: v.string(), result: LogRestApiPostSchema })),
              ),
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
      tags: ['LogRestApi'],
    }),
    validator('json', LogRestApiPostSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/log/:pk',
    describeRoute({
      description: 'Get an item model',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                v.partial(
                  v.object({
                    description_columns: v.partial(
                      v.object({
                        column_name: v.pipe(
                          v.string(),
                          v.description(
                            'The description for the column name. Will be translated by babel',
                          ),
                          v.metadata({ examples: ['A Nice description for the column'] }),
                        ),
                      }),
                    ),
                    id: v.pipe(v.string(), v.description('The item id')),
                    label_columns: v.partial(
                      v.object({
                        column_name: v.pipe(
                          v.string(),
                          v.description(
                            'The label for the column name. Will be translated by babel',
                          ),
                          v.metadata({ examples: ['A Nice label for the column'] }),
                        ),
                      }),
                    ),
                    result: LogRestApiGetSchema,
                    show_columns: v.pipe(v.array(v.string()), v.description('A list of columns')),
                    show_title: v.pipe(
                      v.string(),
                      v.description('A title to render. Will be translated by babel'),
                      v.metadata({ examples: ['Show Item Details'] }),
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
      tags: ['LogRestApi'],
    }),
    validator(
      'param',
      v.object({
        pk: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
