import * as v from 'valibot'

export const SaveMultipleReviewsRequestSchema = v.pipe(
  v.pipe(
    v.object({
      approved: v.pipe(
        v.boolean(),
        v.description('If the review was approved (`true`) or not (`false`).'),
      ),
      id: v.optional(v.pipe(v.string(), v.description('Review ID.'))),
      productId: v.pipe(v.string(), v.description('Product ID.')),
      rating: v.pipe(v.number(), v.description('Customer rating.')),
      reviewerName: v.pipe(v.string(), v.description('Reviewer name.')),
      text: v.pipe(v.string(), v.description("Review's text.")),
      title: v.pipe(v.string(), v.description("Review's title.")),
      verifiedPurchaser: v.pipe(
        v.boolean(),
        v.description('If the reviewer is a verified purchaser (`true`) or not (`false`).'),
      ),
    }),
    v.metadata({
      examples: [
        {
          approved: false,
          productId: '1',
          rating: 4,
          reviewerName: 'Arturo',
          text: 'Great product!',
          title: 'Great product',
          verifiedPurchaser: false,
        },
      ],
    }),
  ),
  v.metadata({ ref: 'SaveMultipleReviewsRequest' }),
)

export type SaveMultipleReviewsRequest = v.InferOutput<typeof SaveMultipleReviewsRequestSchema>

export const SaveReviewRequestSchema = v.pipe(
  v.pipe(
    v.object({
      productId: v.pipe(v.string(), v.description('Product ID.')),
      rating: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Customer rating.'),
      ),
      reviewerName: v.pipe(v.string(), v.description('Reviewer name.')),
      text: v.pipe(v.string(), v.description("Review's text.")),
      title: v.pipe(v.string(), v.description("Review's title.")),
    }),
    v.metadata({
      examples: [
        {
          productId: '65444',
          rating: 5,
          reviewerName: 'Arturo',
          text: 'It is the best product that I have seen',
          title: 'Good Product',
        },
      ],
    }),
  ),
  v.metadata({ ref: 'SaveReviewRequest' }),
)

export type SaveReviewRequest = v.InferOutput<typeof SaveReviewRequestSchema>

export const AppKeySecurityScheme = { in: 'header', name: 'X-VTEX-API-AppKey', type: 'apiKey' }
export const AppTokenSecurityScheme = { in: 'header', name: 'X-VTEX-API-AppToken', type: 'apiKey' }
