import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import { SaveReviewRequestSchema } from '../components'

export const reviewHandler = new Hono()
  .post(
    '/review',
    describeRoute({
      deprecated: false,
      description: 'Creates a single review',
      operationId: 'SaveReview',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                v.pipe(
                  v.partial(
                    v.object({
                      approved: v.pipe(
                        v.boolean(),
                        v.description('If the review was approved (`true`) or not (`false`).'),
                      ),
                      id: v.pipe(v.string(), v.description('Review ID.')),
                      locale: v.pipe(v.nullable(v.string()), v.description("Review's locale.")),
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
                      reviewDateTime: v.pipe(v.string(), v.description("Review's date and time.")),
                      reviewerName: v.pipe(v.string(), v.description('Reviewer name.')),
                      searchDate: v.pipe(v.string(), v.description("Review's search date.")),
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
                  v.description(''),
                  v.metadata({
                    examples: [
                      {
                        approved: false,
                        id: '5323fdaa-c012-11ec-835d-0ebee58edbb3',
                        locale: 'en-US',
                        location: null,
                        pastReviews: null,
                        productId: '65444',
                        rating: 5,
                        reviewDateTime: '04/19/2022 18:55:58',
                        reviewerName: 'Arturo',
                        searchDate: '2022-04-19T18:55:58Z',
                        shopperId: 'user@email.com',
                        sku: '2',
                        text: 'It is the best product that I have seen',
                        title: 'Good Product',
                        verifiedPurchaser: false,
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
      summary: 'Create a Review',
      tags: ['Review'],
    }),
    validator(
      'header',
      v.object({
        'content-type': v.optional(v.string(), 'application/json'),
        accept: v.optional(v.string(), 'application/json'),
      }),
    ),
    validator('json', SaveReviewRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/review/:reviewId',
    describeRoute({
      deprecated: false,
      description: 'Retrieves information of a product review by its ID.',
      operationId: 'GetReviewbyReviewId',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                v.pipe(
                  v.partial(
                    v.object({
                      approved: v.pipe(
                        v.boolean(),
                        v.description('If the review was approved (`true`) or not (`false`).'),
                      ),
                      id: v.pipe(v.string(), v.description('Review ID.')),
                      locale: v.pipe(v.nullable(v.string()), v.description("Review's locale.")),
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
                      reviewDateTime: v.pipe(v.string(), v.description("Review's date and time.")),
                      reviewerName: v.pipe(v.string(), v.description('Reviewer name.')),
                      searchDate: v.pipe(v.string(), v.description("Review's search date.")),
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
                  v.description(''),
                  v.metadata({
                    examples: [
                      {
                        approved: false,
                        id: '5323fdaa-c012-11ec-835d-0ebee58edbb3',
                        locale: 'en-US',
                        location: null,
                        pastReviews: null,
                        productId: '1',
                        rating: 5,
                        reviewDateTime: '04/19/2022 18:55:58',
                        reviewerName: 'Arturo',
                        searchDate: '2022-04-19T18:55:58Z',
                        shopperId: 'user@email.com',
                        sku: '2',
                        text: 'Great product.',
                        title: 'Great product',
                        verifiedPurchaser: false,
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
      summary: 'Get Review by Review ID',
      tags: ['Review'],
    }),
    validator('param', v.object({ reviewId: v.pipe(v.string(), v.metadata({ examples: ['1'] })) })),
    validator(
      'header',
      v.object({
        'content-type': v.optional(v.string(), 'application/json'),
        accept: v.optional(v.string(), 'application/json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/review/:reviewId',
    describeRoute({
      deprecated: false,
      description: 'Deletes an existing review.',
      operationId: 'DeleteReview',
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
      summary: 'Delete Review',
      tags: ['Review'],
    }),
    validator('param', v.object({ reviewId: v.pipe(v.string(), v.metadata({ examples: ['1'] })) })),
    validator(
      'header',
      v.object({
        'content-type': v.optional(v.string(), 'application/json'),
        accept: v.optional(v.string(), 'application/json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/review/:reviewId',
    describeRoute({
      deprecated: false,
      description: 'Updates the information of a review.',
      operationId: 'EditReview',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                v.pipe(
                  v.partial(
                    v.object({
                      approved: v.pipe(
                        v.boolean(),
                        v.description('If the review was approved (`true`) or not (`false`).'),
                      ),
                      id: v.pipe(v.string(), v.description('Review ID.')),
                      locale: v.pipe(v.nullable(v.string()), v.description("Review's locale.")),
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
                      reviewDateTime: v.pipe(v.string(), v.description("Review's date and time.")),
                      reviewerName: v.pipe(v.string(), v.description('Reviewer name.')),
                      searchDate: v.pipe(v.string(), v.description("Review's search date.")),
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
                  v.description(''),
                  v.metadata({
                    examples: [
                      {
                        approved: false,
                        id: '5323fdaa-c012-11ec-835d-0ebee58edbb3',
                        locale: 'en-US',
                        location: null,
                        pastReviews: null,
                        productId: '1',
                        rating: 5,
                        reviewDateTime: '04/19/2022 18:55:58',
                        reviewerName: 'Arturo',
                        searchDate: '2022-04-19T18:55:58Z',
                        shopperId: 'user@email.com',
                        sku: '2',
                        text: 'Great product.',
                        title: 'Great product',
                        verifiedPurchaser: false,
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
      summary: 'Update a Review',
      tags: ['Review'],
    }),
    validator(
      'param',
      v.object({
        reviewId: v.pipe(
          v.string(),
          v.metadata({ examples: ['5323fdaa-c012-11ec-835d-0ebee58edbb3'] }),
        ),
      }),
    ),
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
        v.object({
          locale: v.optional(v.pipe(v.nullable(v.string()), v.description("Review's locale."))),
          productId: v.pipe(v.string(), v.description('Product ID.')),
          rating: v.pipe(v.number(), v.description('Customer rating.')),
          reviewerName: v.pipe(v.string(), v.description('Reviewer name.')),
          shopperId: v.optional(v.pipe(v.string(), v.description('Shopper email.'))),
          text: v.pipe(v.string(), v.description("Review's text.")),
          title: v.pipe(v.string(), v.description("Review's title.")),
          verifiedPurchaser: v.optional(
            v.pipe(
              v.boolean(),
              v.description('If the reviewer is a verified purchaser (`true`) or not (`false`).'),
            ),
          ),
        }),
        v.description(''),
        v.metadata({
          examples: [
            {
              locale: 'en-US',
              productId: '1',
              rating: 5,
              reviewerName: 'Arturo',
              shopperId: 'user@email.com',
              text: 'Great product.',
              title: 'Great product',
              verifiedPurchaser: false,
            },
          ],
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
