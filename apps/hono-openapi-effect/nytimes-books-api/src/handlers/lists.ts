import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema, SchemaTransformation } from 'effect'

export const listsHandler = new Hono()
  .get(
    '/lists/best-sellers/history.json',
    describeRoute({
      description: '',
      operationId: 'GET_lists-best-sellers-history-json',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    copyright:
                      'Copyright (c) 2016 The New York Times Company.  All Rights Reserved.',
                    num_results: 28970,
                    results: [
                      {
                        age_group: '',
                        author: 'Sophia Amoruso',
                        contributor: 'by Sophia Amoruso',
                        contributor_note: '',
                        description: 'An online fashion retailer traces her path to success.',
                        isbns: [{ isbn10: '039916927X', isbn13: '9780399169274' }],
                        price: 0,
                        publisher: 'Portfolio/Penguin/Putnam',
                        ranks_history: [
                          {
                            asterisk: 0,
                            bestsellers_date: '2016-02-27',
                            dagger: 0,
                            display_name: 'Business',
                            list_name: 'Business Books',
                            primary_isbn10: '1591847931',
                            primary_isbn13: '9781591847939',
                            published_date: '2016-03-13',
                            rank: 8,
                            ranks_last_week: null,
                            weeks_on_list: 0,
                          },
                        ],
                        reviews: [
                          {
                            article_chapter_link: '',
                            book_review_link: '',
                            first_chapter_link: '',
                            sunday_review_link: '',
                          },
                        ],
                        title: '#GIRLBOSS',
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
                          age_group: Schema.optionalKey(Schema.String),
                          author: Schema.optionalKey(Schema.String),
                          contributor: Schema.optionalKey(Schema.String),
                          contributor_note: Schema.optionalKey(Schema.String),
                          description: Schema.optionalKey(Schema.String),
                          isbns: Schema.optionalKey(
                            Schema.Array(
                              Schema.Struct({
                                isbn10: Schema.optionalKey(Schema.String),
                                isbn13: Schema.optionalKey(Schema.String),
                              }),
                            ),
                          ),
                          price: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                          publisher: Schema.optionalKey(Schema.String),
                          ranks_history: Schema.optionalKey(
                            Schema.Array(
                              Schema.Struct({
                                asterisk: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                                bestsellers_date: Schema.optionalKey(Schema.String),
                                dagger: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                                display_name: Schema.optionalKey(Schema.String),
                                list_name: Schema.optionalKey(Schema.String),
                                primary_isbn10: Schema.optionalKey(Schema.String),
                                primary_isbn13: Schema.optionalKey(Schema.String),
                                published_date: Schema.optionalKey(Schema.String),
                                rank: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                                ranks_last_week: Schema.optionalKey(Schema.NullOr(Schema.Unknown)),
                                weeks_on_list: Schema.optionalKey(
                                  Schema.Number.check(Schema.isInt()),
                                ),
                              }),
                            ),
                          ),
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
                          title: Schema.optionalKey(Schema.String),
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
      summary: 'Best Seller History List',
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'age-group': Schema.optionalKey(Schema.String),
          author: Schema.optionalKey(Schema.String),
          contributor: Schema.optionalKey(Schema.String),
          isbn: Schema.optionalKey(Schema.String),
          price: Schema.optionalKey(Schema.String),
          publisher: Schema.optionalKey(Schema.String),
          title: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/lists/names.:format',
    describeRoute({
      description: '',
      operationId: 'GET_lists-names-format',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    copyright:
                      'Copyright (c) 2016 The New York Times Company.  All Rights Reserved.',
                    num_results: 53,
                    results: [
                      {
                        display_name: 'Combined Print & E-Book Fiction',
                        list_name: 'Combined Print and E-Book Fiction',
                        list_name_encoded: 'combined-print-and-e-book-fiction',
                        newest_published_date: '2016-03-20',
                        oldest_published_date: '2011-02-13',
                        updated: 'WEEKLY',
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
                          display_name: Schema.optionalKey(Schema.String),
                          list_name: Schema.optionalKey(Schema.String),
                          list_name_encoded: Schema.optionalKey(Schema.String),
                          newest_published_date: Schema.optionalKey(Schema.String),
                          oldest_published_date: Schema.optionalKey(Schema.String),
                          updated: Schema.optionalKey(Schema.String),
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
      summary: 'Best Seller List Names',
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ format: Schema.Literals(['json', 'jsonp']) })),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ 'api-key': Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/lists/overview.:format',
    describeRoute({
      description: '',
      operationId: 'GET_lists-overview-format',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    copyright:
                      'Copyright (c) 2016 The New York Times Company.  All Rights Reserved.',
                    num_results: 210,
                    results: {
                      bestsellers_date: '2016-03-05',
                      lists: [
                        {
                          books: [
                            {
                              age_group: '',
                              author: 'Clive Cussler and Justin Scott',
                              contributor: 'by Clive Cussler and Justin Scott',
                              contributor_note: '',
                              created_date: '2016-03-10 12:00:22',
                              description:
                                'In the ninth book in this series, set in 1906, the New York detective Isaac Bell contends with a crime boss passing as a respectable businessman and a tycoon’s plot against President Theodore Roosevelt.',
                              price: 0,
                              primary_isbn10: '0698406427',
                              primary_isbn13: '9780698406421',
                              publisher: 'Putnam',
                              rank: 1,
                              title: 'THE GANGSTER',
                              updated_date: '2016-03-10 17:00:21',
                            },
                          ],
                          display_name: 'Combined Print & E-Book Fiction',
                          list_id: 704,
                          list_image:
                            'http://du.ec2.nytimes.com.s3.amazonaws.com/prd/books/9780399175954.jpg',
                          list_name: 'Combined Print and E-Book Fiction',
                          updated: 'WEEKLY',
                        },
                      ],
                      published_date: '2016-03-20',
                    },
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
                      Schema.Struct({
                        bestsellers_date: Schema.optionalKey(Schema.String),
                        lists: Schema.optionalKey(
                          Schema.Array(
                            Schema.Struct({
                              books: Schema.optionalKey(
                                Schema.Array(
                                  Schema.Struct({
                                    age_group: Schema.optionalKey(Schema.String),
                                    author: Schema.optionalKey(Schema.String),
                                    contributor: Schema.optionalKey(Schema.String),
                                    contributor_note: Schema.optionalKey(Schema.String),
                                    created_date: Schema.optionalKey(Schema.String),
                                    description: Schema.optionalKey(Schema.String),
                                    price: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                                    primary_isbn10: Schema.optionalKey(Schema.String),
                                    primary_isbn13: Schema.optionalKey(Schema.String),
                                    publisher: Schema.optionalKey(Schema.String),
                                    rank: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                                    title: Schema.optionalKey(Schema.String),
                                    updated_date: Schema.optionalKey(Schema.String),
                                  }),
                                ),
                              ),
                              display_name: Schema.optionalKey(Schema.String),
                              list_id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                              list_image: Schema.optionalKey(Schema.String),
                              list_name: Schema.optionalKey(Schema.String),
                              updated: Schema.optionalKey(Schema.String),
                            }),
                          ),
                        ),
                        published_date: Schema.optionalKey(Schema.String),
                      }),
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
      summary: 'Best Seller List Overview',
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ format: Schema.Literals(['json', 'jsonp']) })),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          published_date: Schema.optionalKey(Schema.String),
          'api-key': Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/lists/:date/:list.json',
    describeRoute({
      description: '',
      operationId: 'GET_lists-date-list-json',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    copyright:
                      'Copyright (c) 2016 The New York Times Company.  All Rights Reserved.',
                    last_modified: '2015-12-25T13:05:20-05:00',
                    num_results: 15,
                    results: {
                      bestsellers_date: '2015-12-19',
                      books: [
                        {
                          age_group: '',
                          amazon_product_url:
                            'http://www.amazon.com/The-Martian-Novel-Andy-Weir-ebook/dp/B00EMXBDMA?tag=thenewyorktim-20',
                          article_chapter_link: '',
                          asterisk: 0,
                          author: 'Andy Weir',
                          book_image:
                            'http://du.ec2.nytimes.com.s3.amazonaws.com/prd/books/9780804139038.jpg',
                          book_review_link: '',
                          contributor: 'by Andy Weir',
                          contributor_note: '',
                          dagger: 0,
                          description:
                            'Separated from his crew, an astronaut embarks on a quest to stay alive on Mars. The basis of the movie.',
                          first_chapter_link: '',
                          isbns: [{ isbn10: '0804139024', isbn13: '9780804139021' }],
                          price: 0,
                          primary_isbn10: '0553418025',
                          primary_isbn13: '9780553418026',
                          publisher: 'Broadway',
                          rank: 1,
                          rank_last_week: 0,
                          sunday_review_link: '',
                          title: 'THE MARTIAN',
                          weeks_on_list: 60,
                        },
                      ],
                      corrections: [],
                      display_name: 'Paperback Trade Fiction',
                      list_name: 'Trade Fiction Paperback',
                      normal_list_ends_at: 10,
                      published_date: '2016-01-03',
                      updated: 'WEEKLY',
                    },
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
                      Schema.Struct({
                        bestsellers_date: Schema.optionalKey(Schema.String),
                        books: Schema.optionalKey(
                          Schema.Array(
                            Schema.Struct({
                              age_group: Schema.optionalKey(Schema.String),
                              amazon_product_url: Schema.optionalKey(Schema.String),
                              article_chapter_link: Schema.optionalKey(Schema.String),
                              asterisk: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                              author: Schema.optionalKey(Schema.String),
                              book_image: Schema.optionalKey(Schema.String),
                              book_review_link: Schema.optionalKey(Schema.String),
                              contributor: Schema.optionalKey(Schema.String),
                              contributor_note: Schema.optionalKey(Schema.String),
                              dagger: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                              description: Schema.optionalKey(Schema.String),
                              first_chapter_link: Schema.optionalKey(Schema.String),
                              isbns: Schema.optionalKey(
                                Schema.Array(
                                  Schema.Struct({
                                    isbn10: Schema.optionalKey(Schema.String),
                                    isbn13: Schema.optionalKey(Schema.String),
                                  }),
                                ),
                              ),
                              price: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                              primary_isbn10: Schema.optionalKey(Schema.String),
                              primary_isbn13: Schema.optionalKey(Schema.String),
                              publisher: Schema.optionalKey(Schema.String),
                              rank: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                              rank_last_week: Schema.optionalKey(
                                Schema.Number.check(Schema.isInt()),
                              ),
                              sunday_review_link: Schema.optionalKey(Schema.String),
                              title: Schema.optionalKey(Schema.String),
                              weeks_on_list: Schema.optionalKey(
                                Schema.Number.check(Schema.isInt()),
                              ),
                            }),
                          ),
                        ),
                        corrections: Schema.optionalKey(Schema.Array(Schema.Struct({}))),
                        display_name: Schema.optionalKey(Schema.String),
                        list_name: Schema.optionalKey(Schema.String),
                        normal_list_ends_at: Schema.optionalKey(
                          Schema.Number.check(Schema.isInt()),
                        ),
                        published_date: Schema.optionalKey(Schema.String),
                        updated: Schema.optionalKey(Schema.String),
                      }),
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
      summary: 'Best Seller List by Date',
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ date: Schema.String, list: Schema.String })),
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
          'list-name': Schema.optionalKey(Schema.String),
          'published-date': Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          'bestsellers-date': Schema.optionalKey(Schema.String),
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
          rank: Schema.optionalKey(Schema.String),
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
