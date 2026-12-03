import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'

export const reviewsFormatHandler = new Hono().get(
  '/reviews.:format',
  describeRoute({
    description: '',
    operationId: 'GET_reviews-format',
    responses: {
      '200': {
        content: {
          'application/json': {
            examples: {
              response: {
                value: {
                  copyright: 'Copyright (c) 2016 The New York Times Company.  All Rights Reserved.',
                  num_results: 2,
                  results: [
                    {
                      book_author: 'Haruki Murakami',
                      book_title: '1Q84',
                      byline: 'JANET MASLIN',
                      isbn13: ['9780307476463'],
                      publication_dt: '2011-11-10',
                      summary:
                        'In “1Q84,” the Japanese novelist Haruki Murakami writes about characters in a Tokyo with two moons.',
                      url: 'http://www.nytimes.com/2011/11/10/books/1q84-by-haruki-murakami-review.html',
                    },
                  ],
                  status: 'OK',
                },
              },
            },
            schema: resolver(
              v.partial(
                v.object({
                  copyright: v.string(),
                  num_results: v.pipe(v.number(), v.integer()),
                  results: v.array(
                    v.partial(
                      v.object({
                        book_author: v.string(),
                        book_title: v.string(),
                        byline: v.string(),
                        isbn13: v.array(v.string()),
                        publication_dt: v.string(),
                        summary: v.string(),
                        url: v.string(),
                      }),
                    ),
                  ),
                  status: v.string(),
                }),
              ),
            ),
          },
        },
        description: '',
      },
    },
    security: [{ 'api-key': [] }],
    summary: 'Reviews',
  }),
  validator('param', v.object({ format: v.picklist(['json', 'jsonp']) })),
  validator(
    'query',
    v.partial(
      v.object({
        isbn: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        title: v.string(),
        author: v.string(),
        'api-key': v.string(),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
