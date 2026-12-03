import { type } from 'arktype'

declare global {
  interface ArkEnv {
    meta(): { ref?: string }
  }
}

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
}).configure({ ref: 'SaveMultipleReviewsRequest' })

export type SaveMultipleReviewsRequest = typeof SaveMultipleReviewsRequestSchema.infer

export const SaveReviewRequestSchema = type({
  productId: type('string').describe('Product ID.'),
  rating: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Customer rating.',
  ),
  reviewerName: type('string').describe('Reviewer name.'),
  text: type('string').describe("Review's text."),
  title: type('string').describe("Review's title."),
}).configure({ ref: 'SaveReviewRequest' })

export type SaveReviewRequest = typeof SaveReviewRequestSchema.infer

export const AppKeySecurityScheme = { in: 'header', name: 'X-VTEX-API-AppKey', type: 'apiKey' }
export const AppTokenSecurityScheme = { in: 'header', name: 'X-VTEX-API-AppToken', type: 'apiKey' }
