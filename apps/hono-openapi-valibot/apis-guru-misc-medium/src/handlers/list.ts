import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'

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
                v.partial(
                  v.object({
                    author: v.pipe(
                      v.string(),
                      v.description('`user_id` of the author'),
                      v.metadata({ examples: ['1985b61817c3'] }),
                    ),
                    claps: v.pipe(
                      v.pipe(
                        v.number(),
                        v.integer(),
                        v.minValue(-2147483648),
                        v.maxValue(2147483647),
                      ),
                      v.metadata({ examples: [48] }),
                    ),
                    count: v.pipe(
                      v.pipe(
                        v.number(),
                        v.integer(),
                        v.minValue(-2147483648),
                        v.maxValue(2147483647),
                      ),
                      v.description('Number of articles in the list'),
                      v.metadata({ examples: [18] }),
                    ),
                    created_at: v.pipe(
                      v.string(),
                      v.metadata({ examples: ['2023-03-12 06:46:46'] }),
                    ),
                    description: v.pipe(
                      v.string(),
                      v.metadata({
                        examples: [
                          'Collections of all the articles and resources related to Medium API',
                        ],
                      }),
                    ),
                    id: v.pipe(v.string(), v.metadata({ examples: ['38f9e0f9bea6'] })),
                    last_item_inserted_at: v.pipe(
                      v.string(),
                      v.metadata({ examples: ['2023-03-12 06:53:02'] }),
                    ),
                    name: v.pipe(v.string(), v.metadata({ examples: ['Medium API'] })),
                    responses_count: v.pipe(
                      v.pipe(
                        v.number(),
                        v.integer(),
                        v.minValue(-2147483648),
                        v.maxValue(2147483647),
                      ),
                      v.metadata({ examples: [1] }),
                    ),
                    thumbnail: v.pipe(
                      v.string(),
                      v.description('Image URL'),
                      v.metadata({
                        examples: [
                          'https://miro.medium.com/0*8f634a2860234802375db89fbfcccb5cc717f3fd.jpeg',
                        ],
                      }),
                    ),
                    voters: v.pipe(
                      v.pipe(
                        v.number(),
                        v.integer(),
                        v.minValue(-2147483648),
                        v.maxValue(2147483647),
                      ),
                      v.metadata({ examples: [1] }),
                    ),
                  }),
                ),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Get List Info',
      tags: ['List'],
    }),
    validator(
      'param',
      v.object({ list_id: v.pipe(v.string(), v.metadata({ examples: ['38f9e0f9bea6'] })) }),
    ),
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
              schema: resolver(
                v.partial(
                  v.object({
                    id: v.pipe(v.string(), v.metadata({ examples: ['38f9e0f9bea6'] })),
                    list_articles: v.array(
                      v.pipe(v.string(), v.metadata({ examples: ['90a01549d8db'] })),
                    ),
                  }),
                ),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Get List Articles',
      tags: ['List'],
    }),
    validator(
      'param',
      v.object({ list_id: v.pipe(v.string(), v.metadata({ examples: ['38f9e0f9bea6'] })) }),
    ),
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
              schema: resolver(
                v.partial(
                  v.object({
                    id: v.pipe(v.string(), v.metadata({ examples: ['38f9e0f9bea6'] })),
                    responses: v.array(
                      v.pipe(v.string(), v.metadata({ examples: ['f31a257b42e8'] })),
                    ),
                  }),
                ),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Get List Responses',
      tags: ['List'],
    }),
    validator(
      'param',
      v.object({ list_id: v.pipe(v.string(), v.metadata({ examples: ['38f9e0f9bea6'] })) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
