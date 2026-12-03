import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'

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
              type({
                'copyright?': 'string',
                'last_modified?': 'string',
                'num_results?': 'number.integer',
                'results?': type(
                  type({
                    'amazon_product_url?': 'string',
                    'asterisk?': 'number.integer',
                    'bestsellers_date?': 'string',
                    'book_details?': type(
                      type({
                        'age_group?': 'string',
                        'author?': 'string',
                        'contributor?': 'string',
                        'contributor_note?': 'string',
                        'description?': 'string',
                        'price?': 'number.integer',
                        'primary_isbn10?': 'string',
                        'primary_isbn13?': 'string',
                        'publisher?': 'string',
                        'title?': 'string',
                      }),
                    ).array(),
                    'dagger?': 'number.integer',
                    'display_name?': 'string',
                    'isbns?': type(type({ 'isbn10?': 'string', 'isbn13?': 'string' })).array(),
                    'list_name?': 'string',
                    'published_date?': 'string',
                    'rank?': 'number.integer',
                    'rank_last_week?': 'number.integer',
                    'reviews?': type(
                      type({
                        'article_chapter_link?': 'string',
                        'book_review_link?': 'string',
                        'first_chapter_link?': 'string',
                        'sunday_review_link?': 'string',
                      }),
                    ).array(),
                    'weeks_on_list?': 'number.integer',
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
    summary: 'Best Seller List',
  }),
  validator('param', type({ format: "'json' | 'jsonp'" })),
  validator(
    'query',
    type({
      'list?': 'string',
      'weeks-on-list?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'bestsellers-date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'date?': 'string',
      'isbn?': 'string',
      'published-date?': 'string',
      'rank?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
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
