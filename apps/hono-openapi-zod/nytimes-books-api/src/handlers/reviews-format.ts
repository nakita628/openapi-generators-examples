import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'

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
              z.object({
                copyright: z.string().exactOptional(),
                num_results: z.int().exactOptional(),
                results: z
                  .array(
                    z.object({
                      book_author: z.string().exactOptional(),
                      book_title: z.string().exactOptional(),
                      byline: z.string().exactOptional(),
                      isbn13: z.array(z.string()).exactOptional(),
                      publication_dt: z.string().exactOptional(),
                      summary: z.string().exactOptional(),
                      url: z.string().exactOptional(),
                    }),
                  )
                  .exactOptional(),
                status: z.string().exactOptional(),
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
  validator('param', z.object({ format: z.enum(['json', 'jsonp']) })),
  validator(
    'query',
    z.object({
      isbn: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      title: z.string().exactOptional(),
      author: z.string().exactOptional(),
      'api-key': z.string().exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
