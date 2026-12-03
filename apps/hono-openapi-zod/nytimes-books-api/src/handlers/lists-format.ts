import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'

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
              z.object({
                copyright: z.string().exactOptional(),
                last_modified: z.string().exactOptional(),
                num_results: z.int().exactOptional(),
                results: z
                  .array(
                    z.object({
                      amazon_product_url: z.string().exactOptional(),
                      asterisk: z.int().exactOptional(),
                      bestsellers_date: z.string().exactOptional(),
                      book_details: z
                        .array(
                          z.object({
                            age_group: z.string().exactOptional(),
                            author: z.string().exactOptional(),
                            contributor: z.string().exactOptional(),
                            contributor_note: z.string().exactOptional(),
                            description: z.string().exactOptional(),
                            price: z.int().exactOptional(),
                            primary_isbn10: z.string().exactOptional(),
                            primary_isbn13: z.string().exactOptional(),
                            publisher: z.string().exactOptional(),
                            title: z.string().exactOptional(),
                          }),
                        )
                        .exactOptional(),
                      dagger: z.int().exactOptional(),
                      display_name: z.string().exactOptional(),
                      isbns: z
                        .array(
                          z.object({
                            isbn10: z.string().exactOptional(),
                            isbn13: z.string().exactOptional(),
                          }),
                        )
                        .exactOptional(),
                      list_name: z.string().exactOptional(),
                      published_date: z.string().exactOptional(),
                      rank: z.int().exactOptional(),
                      rank_last_week: z.int().exactOptional(),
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
                      weeks_on_list: z.int().exactOptional(),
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
    summary: 'Best Seller List',
  }),
  validator('param', z.object({ format: z.enum(['json', 'jsonp']) })),
  validator(
    'query',
    z.object({
      list: z.string().exactOptional(),
      'weeks-on-list': z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      'bestsellers-date': z.iso.datetime({ offset: true }).exactOptional(),
      date: z.string().exactOptional(),
      isbn: z.string().exactOptional(),
      'published-date': z.string().exactOptional(),
      rank: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      'rank-last-week': z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      offset: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().multipleOf(20),
        )
        .exactOptional(),
      'sort-order': z.enum(['ASC', 'DESC']).exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
