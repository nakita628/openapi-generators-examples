import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { SaveMultipleReviewsRequestSchema } from '../components'

const t = initTRPC.create()

export const reviewsRouter = t.router({
  getReviews: t.procedure
    .input(
      type({
        search_term: 'string',
        from: 'string',
        to: 'string',
        order_by: 'string',
        status: 'boolean',
        product_id: 'string',
      }),
    )
    .output(
      type({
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
      }).describe(''),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postReviews: t.procedure
    .input(type(SaveMultipleReviewsRequestSchema).array().describe(''))
    .output(type(type('string').describe('Review ID.')).array().describe('List of review IDs.'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteReviews: t.procedure
    .input(type(type('string').describe('Review ID.')).array().describe('Array of reviews IDs.'))
    .output(type('boolean').describe('If the review was deleted (`true`) or not (`false`).'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
