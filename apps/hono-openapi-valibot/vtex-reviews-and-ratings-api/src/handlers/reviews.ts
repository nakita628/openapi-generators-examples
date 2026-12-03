import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import { SaveMultipleReviewsRequestSchema } from '../components'

export const reviewsHandler = new Hono()
  .get(
    '/reviews',
    describeRoute({
      deprecated: false,
      description: 'Retrieves a list of reviews.',
      operationId: 'GetalistofReviews',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                v.pipe(
                  v.partial(
                    v.object({
                      data: v.pipe(
                        v.array(
                          v.pipe(
                            v.partial(
                              v.object({
                                approved: v.pipe(
                                  v.boolean(),
                                  v.description(
                                    'If the review was approved (`true`) or not (`false`).',
                                  ),
                                ),
                                id: v.pipe(v.string(), v.description('Review ID.')),
                                locale: v.pipe(
                                  v.nullable(v.string()),
                                  v.description("Review's locale."),
                                ),
                                location: v.pipe(
                                  v.nullable(v.string()),
                                  v.description("Review's origin location."),
                                ),
                                pastReviews: v.pipe(
                                  v.nullable(v.string()),
                                  v.description('Past reviews of the same product.'),
                                ),
                                productId: v.pipe(v.string(), v.description('Product ID.')),
                                rating: v.pipe(v.number(), v.description('Customer rating.')),
                                reviewDateTime: v.pipe(
                                  v.string(),
                                  v.description("Review's date and time."),
                                ),
                                reviewerName: v.pipe(v.string(), v.description('Reviewer name.')),
                                searchDate: v.pipe(
                                  v.string(),
                                  v.description("Review's search date."),
                                ),
                                shopperId: v.pipe(v.string(), v.description('Shopper email.')),
                                sku: v.pipe(v.nullable(v.string()), v.description('SKU ID.')),
                                text: v.pipe(v.string(), v.description("Review's text.")),
                                title: v.pipe(v.string(), v.description("Review's title.")),
                                verifiedPurchaser: v.pipe(
                                  v.boolean(),
                                  v.description(
                                    'If the reviewer is a verified purchaser (`true`) or not (`false`).',
                                  ),
                                ),
                              }),
                            ),
                            v.description("Review's information."),
                          ),
                        ),
                        v.description('Array of reviews.'),
                      ),
                      range: v.pipe(
                        v.partial(
                          v.object({
                            from: v.pipe(
                              v.number(),
                              v.description('Zero base starting record number.'),
                            ),
                            to: v.pipe(
                              v.number(),
                              v.description('Zero base ending record number.'),
                            ),
                            total: v.pipe(
                              v.number(),
                              v.description('Total number of reviews on the list.'),
                            ),
                          }),
                        ),
                        v.description("Range of the review's list."),
                      ),
                    }),
                  ),
                  v.description(''),
                  v.metadata({
                    examples: [
                      {
                        data: [
                          {
                            approved: true,
                            id: '1',
                            locale: null,
                            location: '',
                            pastReviews: null,
                            productId: '880035',
                            rating: 3,
                            reviewDateTime: '06/02/2021 20:58:43',
                            reviewerName: 'anon',
                            searchDate: '2021-06-02T20:58:43Z',
                            shopperId: 'anon@email.com',
                            sku: null,
                            text: 'anon',
                            title: 'anon',
                            verifiedPurchaser: false,
                          },
                          {
                            approved: true,
                            id: '2',
                            locale: null,
                            location: '',
                            pastReviews: null,
                            productId: '880035',
                            rating: 5,
                            reviewDateTime: '06/02/2021 21:00:00',
                            reviewerName: 'Brian',
                            searchDate: '2021-06-02T21:00:00Z',
                            shopperId: 'brian@email.com.br',
                            sku: null,
                            text: "it's cool",
                            title: 'logged in',
                            verifiedPurchaser: false,
                          },
                          {
                            approved: true,
                            id: 'c66d8bc0-787c-11ec-82ac-028dd4526e77',
                            locale: 'ko-KR',
                            location: null,
                            pastReviews: null,
                            productId: '880035',
                            rating: 3,
                            reviewDateTime: '01/18/2022 16:36:33',
                            reviewerName: 'ko-KR',
                            searchDate: '2022-01-18T16:36:33Z',
                            shopperId: 'user@email.com',
                            sku: null,
                            text: 'ko-KR',
                            title: 'Korean',
                            verifiedPurchaser: false,
                          },
                        ],
                        range: { from: 0, to: 3, total: 26 },
                      },
                    ],
                  }),
                ),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Get a list of Reviews',
      tags: ['Review'],
    }),
    validator(
      'query',
      v.object({
        search_term: v.pipe(v.string(), v.metadata({ examples: ['search_term'] })),
        from: v.pipe(v.string(), v.metadata({ examples: ['0'] })),
        to: v.pipe(v.string(), v.metadata({ examples: ['3'] })),
        order_by: v.pipe(v.string(), v.metadata({ examples: [':asc'] })),
        status: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          v.metadata({ examples: [true] }),
        ),
        product_id: v.pipe(v.string(), v.metadata({ examples: ['1'] })),
      }),
    ),
    validator(
      'header',
      v.object({
        'content-type': v.optional(v.string(), 'application/json'),
        accept: v.optional(v.string(), 'application/json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/reviews',
    describeRoute({
      deprecated: false,
      description: 'Creates multiple reviews.',
      operationId: 'SaveMultipleReviews',
      responses: {
        '200': {
          content: {
            'application/json': {
              example: [
                '8e1a5e11-c0c9-11ec-835d-0a591b8a3ec1',
                '9257c203-c0c9-11ec-835d-0e02dd207951',
              ],
              schema: resolver(
                v.pipe(
                  v.array(v.pipe(v.string(), v.description('Review ID.'))),
                  v.description('List of review IDs.'),
                ),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Create Multiple Reviews',
      tags: ['Review'],
    }),
    validator(
      'header',
      v.object({
        'content-type': v.optional(v.string(), 'application/json'),
        accept: v.optional(v.string(), 'application/json'),
      }),
    ),
    validator('json', v.pipe(v.array(SaveMultipleReviewsRequestSchema), v.description(''))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/reviews',
    describeRoute({
      deprecated: false,
      description: 'Deletes multiple reviews at once.',
      operationId: 'DeleteMultipleReviews',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                v.pipe(
                  v.boolean(),
                  v.description('If the review was deleted (`true`) or not (`false`).'),
                  v.metadata({ examples: [true] }),
                ),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Delete Multiple Reviews',
      tags: ['Review'],
    }),
    validator(
      'header',
      v.object({
        'content-type': v.optional(v.string(), 'application/json'),
        accept: v.optional(v.string(), 'application/json'),
      }),
    ),
    validator(
      'json',
      v.pipe(
        v.optional(v.array(v.pipe(v.string(), v.description('Review ID.'))), [
          '1',
          '2',
          'c66d8bc0-787c-11ec-82ac-028dd4526e77',
        ]),
        v.description('Array of reviews IDs.'),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
