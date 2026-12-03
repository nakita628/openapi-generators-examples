import { Type, type Static } from 'typebox'

export const SaveMultipleReviewsRequestSchema = Type.Object(
  {
    approved: Type.Boolean({
      description: 'If the review was approved (`true`) or not (`false`).',
    }),
    id: Type.Optional(Type.String({ description: 'Review ID.' })),
    productId: Type.String({ description: 'Product ID.' }),
    rating: Type.Number({ description: 'Customer rating.' }),
    reviewerName: Type.String({ description: 'Reviewer name.' }),
    text: Type.String({ description: "Review's text." }),
    title: Type.String({ description: "Review's title." }),
    verifiedPurchaser: Type.Boolean({
      description: 'If the reviewer is a verified purchaser (`true`) or not (`false`).',
    }),
  },
  {
    ref: 'SaveMultipleReviewsRequest',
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
  },
)

export type SaveMultipleReviewsRequest = Static<typeof SaveMultipleReviewsRequestSchema>

export const SaveReviewRequestSchema = Type.Object(
  {
    productId: Type.String({ description: 'Product ID.' }),
    rating: Type.Integer({ description: 'Customer rating.' }),
    reviewerName: Type.String({ description: 'Reviewer name.' }),
    text: Type.String({ description: "Review's text." }),
    title: Type.String({ description: "Review's title." }),
  },
  {
    ref: 'SaveReviewRequest',
    examples: [
      {
        productId: '65444',
        rating: 5,
        reviewerName: 'Arturo',
        text: 'It is the best product that I have seen',
        title: 'Good Product',
      },
    ],
  },
)

export type SaveReviewRequest = Static<typeof SaveReviewRequestSchema>

export const AppKeySecurityScheme = { in: 'header', name: 'X-VTEX-API-AppKey', type: 'apiKey' }
export const AppTokenSecurityScheme = { in: 'header', name: 'X-VTEX-API-AppToken', type: 'apiKey' }
