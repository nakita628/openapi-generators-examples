import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'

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
              type({
                'copyright?': 'string',
                'num_results?': 'number.integer',
                'results?': type(
                  type({
                    'book_author?': 'string',
                    'book_title?': 'string',
                    'byline?': 'string',
                    'isbn13?': 'string[]',
                    'publication_dt?': 'string',
                    'summary?': 'string',
                    'url?': 'string',
                  }),
                ).array(),
                'status?': 'string',
              }),
            ),
          },
        },
        description: '',
      },
    },
    security: [{ 'api-key': [] }],
    summary: 'Reviews',
  }),
  validator('param', type({ format: "'json' | 'jsonp'" })),
  validator(
    'query',
    type({
      'isbn?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'title?': 'string',
      'author?': 'string',
      'api-key?': 'string',
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
