import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'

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
              v.partial(
                v.object({
                  copyright: v.string(),
                  last_modified: v.string(),
                  num_results: v.pipe(v.number(), v.integer()),
                  results: v.array(
                    v.partial(
                      v.object({
                        amazon_product_url: v.string(),
                        asterisk: v.pipe(v.number(), v.integer()),
                        bestsellers_date: v.string(),
                        book_details: v.array(
                          v.partial(
                            v.object({
                              age_group: v.string(),
                              author: v.string(),
                              contributor: v.string(),
                              contributor_note: v.string(),
                              description: v.string(),
                              price: v.pipe(v.number(), v.integer()),
                              primary_isbn10: v.string(),
                              primary_isbn13: v.string(),
                              publisher: v.string(),
                              title: v.string(),
                            }),
                          ),
                        ),
                        dagger: v.pipe(v.number(), v.integer()),
                        display_name: v.string(),
                        isbns: v.array(
                          v.partial(v.object({ isbn10: v.string(), isbn13: v.string() })),
                        ),
                        list_name: v.string(),
                        published_date: v.string(),
                        rank: v.pipe(v.number(), v.integer()),
                        rank_last_week: v.pipe(v.number(), v.integer()),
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
                        weeks_on_list: v.pipe(v.number(), v.integer()),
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
    summary: 'Best Seller List',
  }),
  validator('param', v.object({ format: v.picklist(['json', 'jsonp']) })),
  validator(
    'query',
    v.partial(
      v.object({
        list: v.string(),
        'weeks-on-list': v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        'bestsellers-date': v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        date: v.string(),
        isbn: v.string(),
        'published-date': v.string(),
        rank: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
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
