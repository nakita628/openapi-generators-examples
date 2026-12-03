import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const SaveMultipleReviewsRequestSchema = type({
  approved: type('boolean').describe('If the review was approved (`true`) or not (`false`).'),
  'id?': type('string').describe('Review ID.'),
  productId: type('string').describe('Product ID.'),
  rating: type('number').describe('Customer rating.'),
  reviewerName: type('string').describe('Reviewer name.'),
  text: type('string').describe("Review's text."),
  title: type('string').describe("Review's title."),
  verifiedPurchaser: type('boolean').describe(
    'If the reviewer is a verified purchaser (`true`) or not (`false`).',
  ),
})

export type SaveMultipleReviewsRequest = typeof SaveMultipleReviewsRequestSchema.infer

export const SaveReviewRequestSchema = type({
  productId: type('string').describe('Product ID.'),
  rating: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Customer rating.',
  ),
  reviewerName: type('string').describe('Reviewer name.'),
  text: type('string').describe("Review's text."),
  title: type('string').describe("Review's title."),
})

export type SaveReviewRequest = typeof SaveReviewRequestSchema.infer

export const AppKeySecurityScheme = { in: 'header', name: 'X-VTEX-API-AppKey', type: 'apiKey' }
export const AppTokenSecurityScheme = { in: 'header', name: 'X-VTEX-API-AppToken', type: 'apiKey' }

export const getRatingProductIdHandler = defineHandler({
  param: { '~standard': type({ productId: 'string' })['~standard'] },
  header: { '~standard': type({ 'content-type': 'string', accept: 'string' })['~standard'] },
  response: {
    '~standard': type({
      'average?': type('number').describe('Avarage rating of the product.'),
      'totalCount?': type('number').describe('Total amount of ranting of the product.'),
    }).describe('')['~standard'],
  },
})

export const postReviewHandler = defineHandler({
  header: { '~standard': type({ 'content-type': 'string', accept: 'string' })['~standard'] },
  json: { '~standard': SaveReviewRequestSchema['~standard'] },
  response: {
    '~standard': type({
      'approved?': type('boolean').describe(
        'If the review was approved (`true`) or not (`false`).',
      ),
      'id?': type('string').describe('Review ID.'),
      'locale?': type('string | null').describe("Review's locale."),
      'location?': type('string | null').describe("Review's origin location."),
      'pastReviews?': type('string | null').describe('Past reviews of the same product.'),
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
    }).describe('')['~standard'],
  },
})

export const getReviewReviewIdHandler = defineHandler({
  param: { '~standard': type({ reviewId: 'string' })['~standard'] },
  header: { '~standard': type({ 'content-type': 'string', accept: 'string' })['~standard'] },
  response: {
    '~standard': type({
      'approved?': type('boolean').describe(
        'If the review was approved (`true`) or not (`false`).',
      ),
      'id?': type('string').describe('Review ID.'),
      'locale?': type('string | null').describe("Review's locale."),
      'location?': type('string | null').describe("Review's origin location."),
      'pastReviews?': type('string | null').describe('Past reviews of the same product.'),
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
    }).describe('')['~standard'],
  },
})

export const deleteReviewReviewIdHandler = defineHandler({
  param: { '~standard': type({ reviewId: 'string' })['~standard'] },
  header: { '~standard': type({ 'content-type': 'string', accept: 'string' })['~standard'] },
  response: {
    '~standard': type('boolean').describe('If the review was deleted (`true`) or not (`false`).')[
      '~standard'
    ],
  },
})

export const patchReviewReviewIdHandler = defineHandler({
  param: { '~standard': type({ reviewId: 'string' })['~standard'] },
  header: { '~standard': type({ 'content-type': 'string', accept: 'string' })['~standard'] },
  json: {
    '~standard': type({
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
    }).describe('')['~standard'],
  },
  response: {
    '~standard': type({
      'approved?': type('boolean').describe(
        'If the review was approved (`true`) or not (`false`).',
      ),
      'id?': type('string').describe('Review ID.'),
      'locale?': type('string | null').describe("Review's locale."),
      'location?': type('string | null').describe("Review's origin location."),
      'pastReviews?': type('string | null').describe('Past reviews of the same product.'),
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
    }).describe('')['~standard'],
  },
})

export const getReviewsHandler = defineHandler({
  query: {
    '~standard': type({
      search_term: 'string',
      from: 'string',
      to: 'string',
      order_by: 'string',
      status: type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      product_id: 'string',
    })['~standard'],
  },
  header: { '~standard': type({ 'content-type': 'string', accept: 'string' })['~standard'] },
  response: {
    '~standard': type({
      'data?': type(
        type({
          'approved?': type('boolean').describe(
            'If the review was approved (`true`) or not (`false`).',
          ),
          'id?': type('string').describe('Review ID.'),
          'locale?': type('string | null').describe("Review's locale."),
          'location?': type('string | null').describe("Review's origin location."),
          'pastReviews?': type('string | null').describe('Past reviews of the same product.'),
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
        }).describe("Review's information."),
      )
        .array()
        .describe('Array of reviews.'),
      'range?': type({
        'from?': type('number').describe('Zero base starting record number.'),
        'to?': type('number').describe('Zero base ending record number.'),
        'total?': type('number').describe('Total number of reviews on the list.'),
      }).describe("Range of the review's list."),
    }).describe('')['~standard'],
  },
})

export const postReviewsHandler = defineHandler({
  header: { '~standard': type({ 'content-type': 'string', accept: 'string' })['~standard'] },
  json: { '~standard': type(SaveMultipleReviewsRequestSchema).array().describe('')['~standard'] },
  response: {
    '~standard': type(type('string').describe('Review ID.'))
      .array()
      .describe('List of review IDs.')['~standard'],
  },
})

export const deleteReviewsHandler = defineHandler({
  header: { '~standard': type({ 'content-type': 'string', accept: 'string' })['~standard'] },
  json: {
    '~standard': type(type('string').describe('Review ID.'))
      .array()
      .describe('Array of reviews IDs.')['~standard'],
  },
  response: {
    '~standard': type('boolean').describe('If the review was deleted (`true`) or not (`false`).')[
      '~standard'
    ],
  },
})
