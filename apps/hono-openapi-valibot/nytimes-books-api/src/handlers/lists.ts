import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'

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
                v.partial(
                  v.object({
                    copyright: v.string(),
                    num_results: v.pipe(v.number(), v.integer()),
                    results: v.array(
                      v.partial(
                        v.object({
                          age_group: v.string(),
                          author: v.string(),
                          contributor: v.string(),
                          contributor_note: v.string(),
                          description: v.string(),
                          isbns: v.array(
                            v.partial(v.object({ isbn10: v.string(), isbn13: v.string() })),
                          ),
                          price: v.pipe(v.number(), v.integer()),
                          publisher: v.string(),
                          ranks_history: v.array(
                            v.partial(
                              v.object({
                                asterisk: v.pipe(v.number(), v.integer()),
                                bestsellers_date: v.string(),
                                dagger: v.pipe(v.number(), v.integer()),
                                display_name: v.string(),
                                list_name: v.string(),
                                primary_isbn10: v.string(),
                                primary_isbn13: v.string(),
                                published_date: v.string(),
                                rank: v.pipe(v.number(), v.integer()),
                                ranks_last_week: v.nullable(v.any()),
                                weeks_on_list: v.pipe(v.number(), v.integer()),
                              }),
                            ),
                          ),
                          reviews: v.array(
                            v.partial(
                              v.object({
                                article_chapter_link: v.string(),
                                book_review_link: v.string(),
                                first_chapter_link: v.string(),
                                sunday_review_link: v.string(),
                              }),
                            ),
                          ),
                          title: v.string(),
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
      summary: 'Best Seller History List',
    }),
    validator(
      'query',
      v.partial(
        v.object({
          'age-group': v.string(),
          author: v.string(),
          contributor: v.string(),
          isbn: v.string(),
          price: v.string(),
          publisher: v.string(),
          title: v.string(),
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
                v.partial(
                  v.object({
                    copyright: v.string(),
                    num_results: v.pipe(v.number(), v.integer()),
                    results: v.array(
                      v.partial(
                        v.object({
                          display_name: v.string(),
                          list_name: v.string(),
                          list_name_encoded: v.string(),
                          newest_published_date: v.string(),
                          oldest_published_date: v.string(),
                          updated: v.string(),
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
      summary: 'Best Seller List Names',
    }),
    validator('param', v.object({ format: v.picklist(['json', 'jsonp']) })),
    validator('query', v.partial(v.object({ 'api-key': v.string() }))),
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
                v.partial(
                  v.object({
                    copyright: v.string(),
                    num_results: v.pipe(v.number(), v.integer()),
                    results: v.partial(
                      v.object({
                        bestsellers_date: v.string(),
                        lists: v.array(
                          v.partial(
                            v.object({
                              books: v.array(
                                v.partial(
                                  v.object({
                                    age_group: v.string(),
                                    author: v.string(),
                                    contributor: v.string(),
                                    contributor_note: v.string(),
                                    created_date: v.string(),
                                    description: v.string(),
                                    price: v.pipe(v.number(), v.integer()),
                                    primary_isbn10: v.string(),
                                    primary_isbn13: v.string(),
                                    publisher: v.string(),
                                    rank: v.pipe(v.number(), v.integer()),
                                    title: v.string(),
                                    updated_date: v.string(),
                                  }),
                                ),
                              ),
                              display_name: v.string(),
                              list_id: v.pipe(v.number(), v.integer()),
                              list_image: v.string(),
                              list_name: v.string(),
                              updated: v.string(),
                            }),
                          ),
                        ),
                        published_date: v.string(),
                      }),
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
      summary: 'Best Seller List Overview',
    }),
    validator('param', v.object({ format: v.picklist(['json', 'jsonp']) })),
    validator('query', v.partial(v.object({ published_date: v.string(), 'api-key': v.string() }))),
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
                v.partial(
                  v.object({
                    copyright: v.string(),
                    last_modified: v.string(),
                    num_results: v.pipe(v.number(), v.integer()),
                    results: v.partial(
                      v.object({
                        bestsellers_date: v.string(),
                        books: v.array(
                          v.partial(
                            v.object({
                              age_group: v.string(),
                              amazon_product_url: v.string(),
                              article_chapter_link: v.string(),
                              asterisk: v.pipe(v.number(), v.integer()),
                              author: v.string(),
                              book_image: v.string(),
                              book_review_link: v.string(),
                              contributor: v.string(),
                              contributor_note: v.string(),
                              dagger: v.pipe(v.number(), v.integer()),
                              description: v.string(),
                              first_chapter_link: v.string(),
                              isbns: v.array(
                                v.partial(v.object({ isbn10: v.string(), isbn13: v.string() })),
                              ),
                              price: v.pipe(v.number(), v.integer()),
                              primary_isbn10: v.string(),
                              primary_isbn13: v.string(),
                              publisher: v.string(),
                              rank: v.pipe(v.number(), v.integer()),
                              rank_last_week: v.pipe(v.number(), v.integer()),
                              sunday_review_link: v.string(),
                              title: v.string(),
                              weeks_on_list: v.pipe(v.number(), v.integer()),
                            }),
                          ),
                        ),
                        corrections: v.array(v.partial(v.object({}))),
                        display_name: v.string(),
                        list_name: v.string(),
                        normal_list_ends_at: v.pipe(v.number(), v.integer()),
                        published_date: v.string(),
                        updated: v.string(),
                      }),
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
      summary: 'Best Seller List by Date',
    }),
    validator('param', v.object({ date: v.string(), list: v.string() })),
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
          'list-name': v.string(),
          'published-date': v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          'bestsellers-date': v.string(),
          'weeks-on-list': v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          rank: v.string(),
          'rank-last-week': v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          offset: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', multipleOf: 20 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.multipleOf(20),
          ),
          'sort-order': v.picklist(['ASC', 'DESC']),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
