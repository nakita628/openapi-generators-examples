import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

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
                toStandardSchemaV1(
                  Type.Object({
                    copyright: Type.Optional(Type.String()),
                    num_results: Type.Optional(Type.Integer()),
                    results: Type.Optional(
                      Type.Array(
                        Type.Object({
                          age_group: Type.Optional(Type.String()),
                          author: Type.Optional(Type.String()),
                          contributor: Type.Optional(Type.String()),
                          contributor_note: Type.Optional(Type.String()),
                          description: Type.Optional(Type.String()),
                          isbns: Type.Optional(
                            Type.Array(
                              Type.Object({
                                isbn10: Type.Optional(Type.String()),
                                isbn13: Type.Optional(Type.String()),
                              }),
                            ),
                          ),
                          price: Type.Optional(Type.Integer()),
                          publisher: Type.Optional(Type.String()),
                          ranks_history: Type.Optional(
                            Type.Array(
                              Type.Object({
                                asterisk: Type.Optional(Type.Integer()),
                                bestsellers_date: Type.Optional(Type.String()),
                                dagger: Type.Optional(Type.Integer()),
                                display_name: Type.Optional(Type.String()),
                                list_name: Type.Optional(Type.String()),
                                primary_isbn10: Type.Optional(Type.String()),
                                primary_isbn13: Type.Optional(Type.String()),
                                published_date: Type.Optional(Type.String()),
                                rank: Type.Optional(Type.Integer()),
                                ranks_last_week: Type.Optional(
                                  Type.Union([Type.Any(), Type.Null()]),
                                ),
                                weeks_on_list: Type.Optional(Type.Integer()),
                              }),
                            ),
                          ),
                          reviews: Type.Optional(
                            Type.Array(
                              Type.Object({
                                article_chapter_link: Type.Optional(Type.String()),
                                book_review_link: Type.Optional(Type.String()),
                                first_chapter_link: Type.Optional(Type.String()),
                                sunday_review_link: Type.Optional(Type.String()),
                              }),
                            ),
                          ),
                          title: Type.Optional(Type.String()),
                        }),
                      ),
                    ),
                    status: Type.Optional(Type.String()),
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
      toStandardSchemaV1(
        Type.Object({
          'age-group': Type.Optional(Type.String()),
          author: Type.Optional(Type.String()),
          contributor: Type.Optional(Type.String()),
          isbn: Type.Optional(Type.String()),
          price: Type.Optional(Type.String()),
          publisher: Type.Optional(Type.String()),
          title: Type.Optional(Type.String()),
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
                toStandardSchemaV1(
                  Type.Object({
                    copyright: Type.Optional(Type.String()),
                    num_results: Type.Optional(Type.Integer()),
                    results: Type.Optional(
                      Type.Array(
                        Type.Object({
                          display_name: Type.Optional(Type.String()),
                          list_name: Type.Optional(Type.String()),
                          list_name_encoded: Type.Optional(Type.String()),
                          newest_published_date: Type.Optional(Type.String()),
                          oldest_published_date: Type.Optional(Type.String()),
                          updated: Type.Optional(Type.String()),
                        }),
                      ),
                    ),
                    status: Type.Optional(Type.String()),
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
      toStandardSchemaV1(
        Type.Object({ format: Type.Union([Type.Literal('json'), Type.Literal('jsonp')]) }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(Type.Object({ 'api-key': Type.Optional(Type.String()) })),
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
                toStandardSchemaV1(
                  Type.Object({
                    copyright: Type.Optional(Type.String()),
                    num_results: Type.Optional(Type.Integer()),
                    results: Type.Optional(
                      Type.Object({
                        bestsellers_date: Type.Optional(Type.String()),
                        lists: Type.Optional(
                          Type.Array(
                            Type.Object({
                              books: Type.Optional(
                                Type.Array(
                                  Type.Object({
                                    age_group: Type.Optional(Type.String()),
                                    author: Type.Optional(Type.String()),
                                    contributor: Type.Optional(Type.String()),
                                    contributor_note: Type.Optional(Type.String()),
                                    created_date: Type.Optional(Type.String()),
                                    description: Type.Optional(Type.String()),
                                    price: Type.Optional(Type.Integer()),
                                    primary_isbn10: Type.Optional(Type.String()),
                                    primary_isbn13: Type.Optional(Type.String()),
                                    publisher: Type.Optional(Type.String()),
                                    rank: Type.Optional(Type.Integer()),
                                    title: Type.Optional(Type.String()),
                                    updated_date: Type.Optional(Type.String()),
                                  }),
                                ),
                              ),
                              display_name: Type.Optional(Type.String()),
                              list_id: Type.Optional(Type.Integer()),
                              list_image: Type.Optional(Type.String()),
                              list_name: Type.Optional(Type.String()),
                              updated: Type.Optional(Type.String()),
                            }),
                          ),
                        ),
                        published_date: Type.Optional(Type.String()),
                      }),
                    ),
                    status: Type.Optional(Type.String()),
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
      toStandardSchemaV1(
        Type.Object({ format: Type.Union([Type.Literal('json'), Type.Literal('jsonp')]) }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          published_date: Type.Optional(Type.String()),
          'api-key': Type.Optional(Type.String()),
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
                toStandardSchemaV1(
                  Type.Object({
                    copyright: Type.Optional(Type.String()),
                    last_modified: Type.Optional(Type.String()),
                    num_results: Type.Optional(Type.Integer()),
                    results: Type.Optional(
                      Type.Object({
                        bestsellers_date: Type.Optional(Type.String()),
                        books: Type.Optional(
                          Type.Array(
                            Type.Object({
                              age_group: Type.Optional(Type.String()),
                              amazon_product_url: Type.Optional(Type.String()),
                              article_chapter_link: Type.Optional(Type.String()),
                              asterisk: Type.Optional(Type.Integer()),
                              author: Type.Optional(Type.String()),
                              book_image: Type.Optional(Type.String()),
                              book_review_link: Type.Optional(Type.String()),
                              contributor: Type.Optional(Type.String()),
                              contributor_note: Type.Optional(Type.String()),
                              dagger: Type.Optional(Type.Integer()),
                              description: Type.Optional(Type.String()),
                              first_chapter_link: Type.Optional(Type.String()),
                              isbns: Type.Optional(
                                Type.Array(
                                  Type.Object({
                                    isbn10: Type.Optional(Type.String()),
                                    isbn13: Type.Optional(Type.String()),
                                  }),
                                ),
                              ),
                              price: Type.Optional(Type.Integer()),
                              primary_isbn10: Type.Optional(Type.String()),
                              primary_isbn13: Type.Optional(Type.String()),
                              publisher: Type.Optional(Type.String()),
                              rank: Type.Optional(Type.Integer()),
                              rank_last_week: Type.Optional(Type.Integer()),
                              sunday_review_link: Type.Optional(Type.String()),
                              title: Type.Optional(Type.String()),
                              weeks_on_list: Type.Optional(Type.Integer()),
                            }),
                          ),
                        ),
                        corrections: Type.Optional(Type.Array(Type.Object({}))),
                        display_name: Type.Optional(Type.String()),
                        list_name: Type.Optional(Type.String()),
                        normal_list_ends_at: Type.Optional(Type.Integer()),
                        published_date: Type.Optional(Type.String()),
                        updated: Type.Optional(Type.String()),
                      }),
                    ),
                    status: Type.Optional(Type.String()),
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
      toStandardSchemaV1(Type.Object({ date: Type.String(), list: Type.String() })),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          isbn: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          'list-name': Type.Optional(Type.String()),
          'published-date': Type.Optional(Type.String({ format: 'date-time' })),
          'bestsellers-date': Type.Optional(Type.String()),
          'weeks-on-list': Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          rank: Type.Optional(Type.String()),
          'rank-last-week': Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          offset: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) =>
                  ((number) =>
                    (Number.isInteger(number) && (1 / 20) % 1 === 0) ||
                    ((remainder) =>
                      Math.min(
                        Math.abs(remainder),
                        Math.abs(remainder - 20),
                        Math.abs(remainder + 20),
                      ) < 1e-10)(number % 20))(Number(value)),
                () => 'must be multiple of 20',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          'sort-order': Type.Optional(Type.Union([Type.Literal('ASC'), Type.Literal('DESC')])),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
