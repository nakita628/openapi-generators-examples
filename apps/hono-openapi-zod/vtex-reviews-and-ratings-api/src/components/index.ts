import * as z from 'zod'

export const SaveMultipleReviewsRequestSchema = z
  .object({
    approved: z
      .boolean()
      .meta({ description: 'If the review was approved (`true`) or not (`false`).' }),
    id: z.string().meta({ description: 'Review ID.' }).exactOptional(),
    productId: z.string().meta({ description: 'Product ID.' }),
    rating: z.number().meta({ description: 'Customer rating.' }),
    reviewerName: z.string().meta({ description: 'Reviewer name.' }),
    text: z.string().meta({ description: "Review's text." }),
    title: z.string().meta({ description: "Review's title." }),
    verifiedPurchaser: z
      .boolean()
      .meta({ description: 'If the reviewer is a verified purchaser (`true`) or not (`false`).' }),
  })
  .meta({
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
  })
  .meta({ ref: 'SaveMultipleReviewsRequest' })

export type SaveMultipleReviewsRequest = z.infer<typeof SaveMultipleReviewsRequestSchema>

export const SaveReviewRequestSchema = z
  .object({
    productId: z.string().meta({ description: 'Product ID.' }),
    rating: z.int32().meta({ description: 'Customer rating.' }),
    reviewerName: z.string().meta({ description: 'Reviewer name.' }),
    text: z.string().meta({ description: "Review's text." }),
    title: z.string().meta({ description: "Review's title." }),
  })
  .meta({
    examples: [
      {
        productId: '65444',
        rating: 5,
        reviewerName: 'Arturo',
        text: 'It is the best product that I have seen',
        title: 'Good Product',
      },
    ],
  })
  .meta({ ref: 'SaveReviewRequest' })

export type SaveReviewRequest = z.infer<typeof SaveReviewRequestSchema>

export const AppKeySecurityScheme = { in: 'header', name: 'X-VTEX-API-AppKey', type: 'apiKey' }
export const AppTokenSecurityScheme = { in: 'header', name: 'X-VTEX-API-AppToken', type: 'apiKey' }
