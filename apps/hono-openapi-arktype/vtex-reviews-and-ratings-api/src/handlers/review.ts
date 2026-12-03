import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
                type({
                  'approved?': type('boolean').describe(
                    'If the review was approved (`true`) or not (`false`).',
                  ),
                  'id?': type('string').describe('Review ID.'),
                  'locale?': type('string | null').describe("Review's locale."),
                  'location?': type('string | null').describe("Review's origin location."),
                  'pastReviews?': type('string | null').describe(
                    'Past reviews of the same product.',
                  ),
                  'productId?': type('string').describe('Product ID.'),
                  'rating?': type('number').describe('Customer rating.'),
                  'reviewDateTime?': type('string').describe("Review's date and time."),
                  'reviewerName?': type('string').describe('Reviewer name.'),
                  'searchDate?': type('string').describe("Review's search date."),
                  'shopperId?': type('string').describe('Shopper email.'),
                  'sku?': type('string | null').describe('SKU ID.'),
                  'text?': type('string').describe("Review's text."),
                  'title?': type('string').describe("Review's title."),
                  'verifiedPurchaser?': type('boolean').describe(
                    'If the reviewer is a verified purchaser (`true`) or not (`false`).',
                  ),
                }).describe(''),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Create a Review',
      tags: ['Review'],
    }),
    validator('header', type({ 'content-type': 'string', accept: 'string' })),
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
                type({
                  'approved?': type('boolean').describe(
                    'If the review was approved (`true`) or not (`false`).',
                  ),
                  'id?': type('string').describe('Review ID.'),
                  'locale?': type('string | null').describe("Review's locale."),
                  'location?': type('string | null').describe("Review's origin location."),
                  'pastReviews?': type('string | null').describe(
                    'Past reviews of the same product.',
                  ),
                  'productId?': type('string').describe('Product ID.'),
                  'rating?': type('number').describe('Customer rating.'),
                  'reviewDateTime?': type('string').describe("Review's date and time."),
                  'reviewerName?': type('string').describe('Reviewer name.'),
                  'searchDate?': type('string').describe("Review's search date."),
                  'shopperId?': type('string').describe('Shopper email.'),
                  'sku?': type('string | null').describe('SKU ID.'),
                  'text?': type('string').describe("Review's text."),
                  'title?': type('string').describe("Review's title."),
                  'verifiedPurchaser?': type('boolean').describe(
                    'If the reviewer is a verified purchaser (`true`) or not (`false`).',
                  ),
                }).describe(''),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Get Review by Review ID',
      tags: ['Review'],
    }),
    validator('param', type({ reviewId: 'string' })),
    validator('header', type({ 'content-type': 'string', accept: 'string' })),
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
                type('boolean').describe('If the review was deleted (`true`) or not (`false`).'),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Delete Review',
      tags: ['Review'],
    }),
    validator('param', type({ reviewId: 'string' })),
    validator('header', type({ 'content-type': 'string', accept: 'string' })),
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
                type({
                  'approved?': type('boolean').describe(
                    'If the review was approved (`true`) or not (`false`).',
                  ),
                  'id?': type('string').describe('Review ID.'),
                  'locale?': type('string | null').describe("Review's locale."),
                  'location?': type('string | null').describe("Review's origin location."),
                  'pastReviews?': type('string | null').describe(
                    'Past reviews of the same product.',
                  ),
                  'productId?': type('string').describe('Product ID.'),
                  'rating?': type('number').describe('Customer rating.'),
                  'reviewDateTime?': type('string').describe("Review's date and time."),
                  'reviewerName?': type('string').describe('Reviewer name.'),
                  'searchDate?': type('string').describe("Review's search date."),
                  'shopperId?': type('string').describe('Shopper email.'),
                  'sku?': type('string | null').describe('SKU ID.'),
                  'text?': type('string').describe("Review's text."),
                  'title?': type('string').describe("Review's title."),
                  'verifiedPurchaser?': type('boolean').describe(
                    'If the reviewer is a verified purchaser (`true`) or not (`false`).',
                  ),
                }).describe(''),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Update a Review',
      tags: ['Review'],
    }),
    validator('param', type({ reviewId: 'string' })),
    validator('header', type({ 'content-type': 'string', accept: 'string' })),
    validator(
      'json',
      type({
        'locale?': type('string | null').describe("Review's locale."),
        productId: type('string').describe('Product ID.'),
        rating: type('number').describe('Customer rating.'),
        reviewerName: type('string').describe('Reviewer name.'),
        'shopperId?': type('string').describe('Shopper email.'),
        text: type('string').describe("Review's text."),
        title: type('string').describe("Review's title."),
        'verifiedPurchaser?': type('boolean').describe(
          'If the reviewer is a verified purchaser (`true`) or not (`false`).',
        ),
      }).describe(''),
    ),
    (c) => { throw new Error('Not implemented') },
  )
