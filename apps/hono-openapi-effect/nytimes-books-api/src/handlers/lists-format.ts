import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema, SchemaTransformation } from 'effect'

export const listsFormatHandler = new Hono().get(
  '/lists.:format',
  describeRoute({
    description: '',
    operationId: 'GET_lists-format',
    responses: {
      '200': {
        content: {
          'application/json': {
            examples: {
              response: {
                value: {
                  copyright: 'Copyright (c) 2016 The New York Times Company.  All Rights Reserved.',
                  last_modified: '2016-03-11T13:09:01-05:00',
                  num_results: 1,
                  results: [
                    {
                      amazon_product_url:
                        'http://www.amazon.com/Girls-Guide-Moving-On-Novel-ebook/dp/B00ZNE17B4?tag=thenewyorktim-20',
                      asterisk: 0,
                      bestsellers_date: '2016-03-05',
                      book_details: [
                        {
                          age_group: '',
                          author: 'Debbie Macomber',
                          contributor: 'by Debbie Macomber',
                          contributor_note: '',
                          description:
                            'A mother and her daughter-in-law both leave unhappy marriages and take up with new men.',
                          price: 0,
                          primary_isbn10: '0553391925',
                          primary_isbn13: '9780553391923',
                          publisher: 'Ballantine',
                          title: "A GIRL'S GUIDE TO MOVING ON",
                        },
                      ],
                      dagger: 0,
                      display_name: 'Hardcover Fiction',
                      isbns: [{ isbn10: '0553391925', isbn13: '9780553391923' }],
                      list_name: 'Hardcover Fiction',
                      published_date: '2016-03-20',
                      rank: 5,
                      rank_last_week: 2,
                      reviews: [
                        {
                          article_chapter_link: '',
                          book_review_link: '',
                          first_chapter_link: '',
                          sunday_review_link: '',
                        },
                      ],
                      weeks_on_list: 2,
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
                  last_modified: Schema.optionalKey(Schema.String),
                  num_results: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                  results: Schema.optionalKey(
                    Schema.Array(
                      Schema.Struct({
                        amazon_product_url: Schema.optionalKey(Schema.String),
                        asterisk: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                        bestsellers_date: Schema.optionalKey(Schema.String),
                        book_details: Schema.optionalKey(
                          Schema.Array(
                            Schema.Struct({
                              age_group: Schema.optionalKey(Schema.String),
                              author: Schema.optionalKey(Schema.String),
                              contributor: Schema.optionalKey(Schema.String),
                              contributor_note: Schema.optionalKey(Schema.String),
                              description: Schema.optionalKey(Schema.String),
                              price: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                              primary_isbn10: Schema.optionalKey(Schema.String),
                              primary_isbn13: Schema.optionalKey(Schema.String),
                              publisher: Schema.optionalKey(Schema.String),
                              title: Schema.optionalKey(Schema.String),
                            }),
                          ),
                        ),
                        dagger: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                        display_name: Schema.optionalKey(Schema.String),
                        isbns: Schema.optionalKey(
                          Schema.Array(
                            Schema.Struct({
                              isbn10: Schema.optionalKey(Schema.String),
                              isbn13: Schema.optionalKey(Schema.String),
                            }),
                          ),
                        ),
                        list_name: Schema.optionalKey(Schema.String),
                        published_date: Schema.optionalKey(Schema.String),
                        rank: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                        rank_last_week: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                        reviews: Schema.optionalKey(
                          Schema.Array(
                            Schema.Struct({
                              article_chapter_link: Schema.optionalKey(Schema.String),
                              book_review_link: Schema.optionalKey(Schema.String),
                              first_chapter_link: Schema.optionalKey(Schema.String),
                              sunday_review_link: Schema.optionalKey(Schema.String),
                            }),
                          ),
                        ),
                        weeks_on_list: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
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
    summary: 'Best Seller List',
  }),
  validator(
    'param',
    Schema.toStandardSchemaV1(Schema.Struct({ format: Schema.Literals(['json', 'jsonp']) })),
  ),
  validator(
    'query',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        list: Schema.optionalKey(Schema.String),
        'weeks-on-list': Schema.optionalKey(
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
        'bestsellers-date': Schema.optionalKey(
          Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        date: Schema.optionalKey(Schema.String),
        isbn: Schema.optionalKey(Schema.String),
        'published-date': Schema.optionalKey(Schema.String),
        rank: Schema.optionalKey(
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
        'rank-last-week': Schema.optionalKey(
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
        offset: Schema.optionalKey(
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
            .check(Schema.isInt(), Schema.isMultipleOf(20)),
        ),
        'sort-order': Schema.optionalKey(Schema.Literals(['ASC', 'DESC'])),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
