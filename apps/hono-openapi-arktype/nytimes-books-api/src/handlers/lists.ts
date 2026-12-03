import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'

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
                type({
                  'copyright?': 'string',
                  'num_results?': 'number.integer',
                  'results?': type(
                    type({
                      'age_group?': 'string',
                      'author?': 'string',
                      'contributor?': 'string',
                      'contributor_note?': 'string',
                      'description?': 'string',
                      'isbns?': type(type({ 'isbn10?': 'string', 'isbn13?': 'string' })).array(),
                      'price?': 'number.integer',
                      'publisher?': 'string',
                      'ranks_history?': type(
                        type({
                          'asterisk?': 'number.integer',
                          'bestsellers_date?': 'string',
                          'dagger?': 'number.integer',
                          'display_name?': 'string',
                          'list_name?': 'string',
                          'primary_isbn10?': 'string',
                          'primary_isbn13?': 'string',
                          'published_date?': 'string',
                          'rank?': 'number.integer',
                          'ranks_last_week?': 'unknown | null',
                          'weeks_on_list?': 'number.integer',
                        }),
                      ).array(),
                      'reviews?': type(
                        type({
                          'article_chapter_link?': 'string',
                          'book_review_link?': 'string',
                          'first_chapter_link?': 'string',
                          'sunday_review_link?': 'string',
                        }),
                      ).array(),
                      'title?': 'string',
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
      summary: 'Best Seller History List',
    }),
    validator(
      'query',
      type({
        'age-group?': 'string',
        'author?': 'string',
        'contributor?': 'string',
        'isbn?': 'string',
        'price?': 'string',
        'publisher?': 'string',
        'title?': 'string',
      }),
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
                type({
                  'copyright?': 'string',
                  'num_results?': 'number.integer',
                  'results?': type(
                    type({
                      'display_name?': 'string',
                      'list_name?': 'string',
                      'list_name_encoded?': 'string',
                      'newest_published_date?': 'string',
                      'oldest_published_date?': 'string',
                      'updated?': 'string',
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
      summary: 'Best Seller List Names',
    }),
    validator('param', type({ format: "'json' | 'jsonp'" })),
    validator('query', type({ 'api-key?': 'string' })),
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
                type({
                  'copyright?': 'string',
                  'num_results?': 'number.integer',
                  'results?': type({
                    'bestsellers_date?': 'string',
                    'lists?': type(
                      type({
                        'books?': type(
                          type({
                            'age_group?': 'string',
                            'author?': 'string',
                            'contributor?': 'string',
                            'contributor_note?': 'string',
                            'created_date?': 'string',
                            'description?': 'string',
                            'price?': 'number.integer',
                            'primary_isbn10?': 'string',
                            'primary_isbn13?': 'string',
                            'publisher?': 'string',
                            'rank?': 'number.integer',
                            'title?': 'string',
                            'updated_date?': 'string',
                          }),
                        ).array(),
                        'display_name?': 'string',
                        'list_id?': 'number.integer',
                        'list_image?': 'string',
                        'list_name?': 'string',
                        'updated?': 'string',
                      }),
                    ).array(),
                    'published_date?': 'string',
                  }),
                  'status?': 'string',
                }),
              ),
            },
          },
          description: '',
        },
      },
      security: [{ 'api-key': [] }],
      summary: 'Best Seller List Overview',
    }),
    validator('param', type({ format: "'json' | 'jsonp'" })),
    validator('query', type({ 'published_date?': 'string', 'api-key?': 'string' })),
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
                type({
                  'copyright?': 'string',
                  'last_modified?': 'string',
                  'num_results?': 'number.integer',
                  'results?': type({
                    'bestsellers_date?': 'string',
                    'books?': type(
                      type({
                        'age_group?': 'string',
                        'amazon_product_url?': 'string',
                        'article_chapter_link?': 'string',
                        'asterisk?': 'number.integer',
                        'author?': 'string',
                        'book_image?': 'string',
                        'book_review_link?': 'string',
                        'contributor?': 'string',
                        'contributor_note?': 'string',
                        'dagger?': 'number.integer',
                        'description?': 'string',
                        'first_chapter_link?': 'string',
                        'isbns?': type(type({ 'isbn10?': 'string', 'isbn13?': 'string' })).array(),
                        'price?': 'number.integer',
                        'primary_isbn10?': 'string',
                        'primary_isbn13?': 'string',
                        'publisher?': 'string',
                        'rank?': 'number.integer',
                        'rank_last_week?': 'number.integer',
                        'sunday_review_link?': 'string',
                        'title?': 'string',
                        'weeks_on_list?': 'number.integer',
                      }),
                    ).array(),
                    'corrections?': type(type({})).array(),
                    'display_name?': 'string',
                    'list_name?': 'string',
                    'normal_list_ends_at?': 'number.integer',
                    'published_date?': 'string',
                    'updated?': 'string',
                  }),
                  'status?': 'string',
                }),
              ),
            },
          },
          description: '',
        },
      },
      security: [{ 'api-key': [] }],
      summary: 'Best Seller List by Date',
    }),
    validator('param', type({ date: 'string', list: 'string' })),
    validator(
      'query',
      type({
        'isbn?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'list-name?': 'string',
        'published-date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'bestsellers-date?': 'string',
        'weeks-on-list?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'rank?': 'string',
        'rank-last-week?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'offset?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer % 20'),
        'sort-order?': "'ASC' | 'DESC'",
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
