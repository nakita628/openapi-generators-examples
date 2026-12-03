import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'

export const listHandler = new Hono()
  .get(
    '/list/:list_id',
    describeRoute({
      description:
        'Returns the list-related information such as *id, name, author, description,  thumbnail image url, creation datetime, last article inserted datetime,  number of articles in the list, claps, voters, and comments/responses*.\n',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                type({
                  'author?': type('string').describe('`user_id` of the author'),
                  'claps?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
                  'count?': type(
                    'number.integer >= -2147483648 & number.integer <= 2147483647',
                  ).describe('Number of articles in the list'),
                  'created_at?': 'string',
                  'description?': 'string',
                  'id?': 'string',
                  'last_item_inserted_at?': 'string',
                  'name?': 'string',
                  'responses_count?':
                    'number.integer >= -2147483648 & number.integer <= 2147483647',
                  'thumbnail?': type('string').describe('Image URL'),
                  'voters?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
                }),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Get List Info',
      tags: ['List'],
    }),
    validator('param', type({ list_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/list/:list_id/articles',
    describeRoute({
      description: 'Returns an array of `articles_ids` present in the given Medium List.\n',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(type({ 'id?': 'string', 'list_articles?': 'string[]' })),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Get List Articles',
      tags: ['List'],
    }),
    validator('param', type({ list_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/list/:list_id/responses',
    describeRoute({
      description:
        'Returns an array of `response_ids` of the comments (same as `article_ids`) on the given Medium List.\n',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(type({ 'id?': 'string', 'responses?': 'string[]' })),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Get List Responses',
      tags: ['List'],
    }),
    validator('param', type({ list_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
