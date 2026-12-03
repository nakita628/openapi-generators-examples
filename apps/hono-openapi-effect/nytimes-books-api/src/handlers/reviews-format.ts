import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema, SchemaTransformation } from 'effect'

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
              Schema.toStandardSchemaV1(
                Schema.Struct({
                  copyright: Schema.optionalKey(Schema.String),
                  num_results: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                  results: Schema.optionalKey(
                    Schema.Array(
                      Schema.Struct({
                        book_author: Schema.optionalKey(Schema.String),
                        book_title: Schema.optionalKey(Schema.String),
                        byline: Schema.optionalKey(Schema.String),
                        isbn13: Schema.optionalKey(Schema.Array(Schema.String)),
                        publication_dt: Schema.optionalKey(Schema.String),
                        summary: Schema.optionalKey(Schema.String),
                        url: Schema.optionalKey(Schema.String),
                      }),
                    ),
                  ),
                  status: Schema.optionalKey(Schema.String),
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
  validator(
    'param',
    Schema.toStandardSchemaV1(Schema.Struct({ format: Schema.Literals(['json', 'jsonp']) })),
  ),
  validator(
    'query',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        isbn: Schema.optionalKey(
          Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        ),
        title: Schema.optionalKey(Schema.String),
        author: Schema.optionalKey(Schema.String),
        'api-key': Schema.optionalKey(Schema.String),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
