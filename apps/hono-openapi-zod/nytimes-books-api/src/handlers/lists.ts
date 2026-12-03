import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'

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
                z.object({
                  copyright: z.string().exactOptional(),
                  num_results: z.int().exactOptional(),
                  results: z
                    .array(
                      z.object({
                        age_group: z.string().exactOptional(),
                        author: z.string().exactOptional(),
                        contributor: z.string().exactOptional(),
                        contributor_note: z.string().exactOptional(),
                        description: z.string().exactOptional(),
                        isbns: z
                          .array(
                            z.object({
                              isbn10: z.string().exactOptional(),
                              isbn13: z.string().exactOptional(),
                            }),
                          )
                          .exactOptional(),
                        price: z.int().exactOptional(),
                        publisher: z.string().exactOptional(),
                        ranks_history: z
                          .array(
                            z.object({
                              asterisk: z.int().exactOptional(),
                              bestsellers_date: z.string().exactOptional(),
                              dagger: z.int().exactOptional(),
                              display_name: z.string().exactOptional(),
                              list_name: z.string().exactOptional(),
                              primary_isbn10: z.string().exactOptional(),
                              primary_isbn13: z.string().exactOptional(),
                              published_date: z.string().exactOptional(),
                              rank: z.int().exactOptional(),
                              ranks_last_week: z.any().nullable().exactOptional(),
                              weeks_on_list: z.int().exactOptional(),
                            }),
                          )
                          .exactOptional(),
                        reviews: z
                          .array(
                            z.object({
                              article_chapter_link: z.string().exactOptional(),
                              book_review_link: z.string().exactOptional(),
                              first_chapter_link: z.string().exactOptional(),
                              sunday_review_link: z.string().exactOptional(),
                            }),
                          )
                          .exactOptional(),
                        title: z.string().exactOptional(),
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
      summary: 'Best Seller History List',
    }),
    validator(
      'query',
      z.object({
        'age-group': z.string().exactOptional(),
        author: z.string().exactOptional(),
        contributor: z.string().exactOptional(),
        isbn: z.string().exactOptional(),
        price: z.string().exactOptional(),
        publisher: z.string().exactOptional(),
        title: z.string().exactOptional(),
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
                z.object({
                  copyright: z.string().exactOptional(),
                  num_results: z.int().exactOptional(),
                  results: z
                    .array(
                      z.object({
                        display_name: z.string().exactOptional(),
                        list_name: z.string().exactOptional(),
                        list_name_encoded: z.string().exactOptional(),
                        newest_published_date: z.string().exactOptional(),
                        oldest_published_date: z.string().exactOptional(),
                        updated: z.string().exactOptional(),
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
      summary: 'Best Seller List Names',
    }),
    validator('param', z.object({ format: z.enum(['json', 'jsonp']) })),
    validator('query', z.object({ 'api-key': z.string().exactOptional() })),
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
                z.object({
                  copyright: z.string().exactOptional(),
                  num_results: z.int().exactOptional(),
                  results: z
                    .object({
                      bestsellers_date: z.string().exactOptional(),
                      lists: z
                        .array(
                          z.object({
                            books: z
                              .array(
                                z.object({
                                  age_group: z.string().exactOptional(),
                                  author: z.string().exactOptional(),
                                  contributor: z.string().exactOptional(),
                                  contributor_note: z.string().exactOptional(),
                                  created_date: z.string().exactOptional(),
                                  description: z.string().exactOptional(),
                                  price: z.int().exactOptional(),
                                  primary_isbn10: z.string().exactOptional(),
                                  primary_isbn13: z.string().exactOptional(),
                                  publisher: z.string().exactOptional(),
                                  rank: z.int().exactOptional(),
                                  title: z.string().exactOptional(),
                                  updated_date: z.string().exactOptional(),
                                }),
                              )
                              .exactOptional(),
                            display_name: z.string().exactOptional(),
                            list_id: z.int().exactOptional(),
                            list_image: z.string().exactOptional(),
                            list_name: z.string().exactOptional(),
                            updated: z.string().exactOptional(),
                          }),
                        )
                        .exactOptional(),
                      published_date: z.string().exactOptional(),
                    })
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
      summary: 'Best Seller List Overview',
    }),
    validator('param', z.object({ format: z.enum(['json', 'jsonp']) })),
    validator(
      'query',
      z.object({
        published_date: z.string().exactOptional(),
        'api-key': z.string().exactOptional(),
      }),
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
                z.object({
                  copyright: z.string().exactOptional(),
                  last_modified: z.string().exactOptional(),
                  num_results: z.int().exactOptional(),
                  results: z
                    .object({
                      bestsellers_date: z.string().exactOptional(),
                      books: z
                        .array(
                          z.object({
                            age_group: z.string().exactOptional(),
                            amazon_product_url: z.string().exactOptional(),
                            article_chapter_link: z.string().exactOptional(),
                            asterisk: z.int().exactOptional(),
                            author: z.string().exactOptional(),
                            book_image: z.string().exactOptional(),
                            book_review_link: z.string().exactOptional(),
                            contributor: z.string().exactOptional(),
                            contributor_note: z.string().exactOptional(),
                            dagger: z.int().exactOptional(),
                            description: z.string().exactOptional(),
                            first_chapter_link: z.string().exactOptional(),
                            isbns: z
                              .array(
                                z.object({
                                  isbn10: z.string().exactOptional(),
                                  isbn13: z.string().exactOptional(),
                                }),
                              )
                              .exactOptional(),
                            price: z.int().exactOptional(),
                            primary_isbn10: z.string().exactOptional(),
                            primary_isbn13: z.string().exactOptional(),
                            publisher: z.string().exactOptional(),
                            rank: z.int().exactOptional(),
                            rank_last_week: z.int().exactOptional(),
                            sunday_review_link: z.string().exactOptional(),
                            title: z.string().exactOptional(),
                            weeks_on_list: z.int().exactOptional(),
                          }),
                        )
                        .exactOptional(),
                      corrections: z.array(z.object({})).exactOptional(),
                      display_name: z.string().exactOptional(),
                      list_name: z.string().exactOptional(),
                      normal_list_ends_at: z.int().exactOptional(),
                      published_date: z.string().exactOptional(),
                      updated: z.string().exactOptional(),
                    })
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
      summary: 'Best Seller List by Date',
    }),
    validator('param', z.object({ date: z.string(), list: z.string() })),
    validator(
      'query',
      z.object({
        isbn: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        'list-name': z.string().exactOptional(),
        'published-date': z.iso.datetime({ offset: true }).exactOptional(),
        'bestsellers-date': z.string().exactOptional(),
        'weeks-on-list': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        rank: z.string().exactOptional(),
        'rank-last-week': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().multipleOf(20),
          )
          .exactOptional(),
        'sort-order': z.enum(['ASC', 'DESC']).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
