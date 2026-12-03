import { Schema } from 'effect'

export const SaveMultipleReviewsRequestSchema = Schema.Struct({
  approved: Schema.Boolean.annotate({
    description: 'If the review was approved (`true`) or not (`false`).',
  }),
  id: Schema.optionalKey(Schema.String.annotate({ description: 'Review ID.' })),
  productId: Schema.String.annotate({ description: 'Product ID.' }),
  rating: Schema.Number.annotate({ description: 'Customer rating.' }),
  reviewerName: Schema.String.annotate({ description: 'Reviewer name.' }),
  text: Schema.String.annotate({ description: "Review's text." }),
  title: Schema.String.annotate({ description: "Review's title." }),
  verifiedPurchaser: Schema.Boolean.annotate({
    description: 'If the reviewer is a verified purchaser (`true`) or not (`false`).',
  }),
})
  .annotate({
    jsonSchemaExamples: [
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
  .annotate({ identifier: 'SaveMultipleReviewsRequest' })

export type SaveMultipleReviewsRequest = Schema.Schema.Type<typeof SaveMultipleReviewsRequestSchema>

export const SaveReviewRequestSchema = Schema.Struct({
  productId: Schema.String.annotate({ description: 'Product ID.' }),
  rating: Schema.Number.check(Schema.isInt32()).annotate({ description: 'Customer rating.' }),
  reviewerName: Schema.String.annotate({ description: 'Reviewer name.' }),
  text: Schema.String.annotate({ description: "Review's text." }),
  title: Schema.String.annotate({ description: "Review's title." }),
})
  .annotate({
    jsonSchemaExamples: [
      {
        productId: '65444',
        rating: 5,
        reviewerName: 'Arturo',
        text: 'It is the best product that I have seen',
        title: 'Good Product',
      },
    ],
  })
  .annotate({ identifier: 'SaveReviewRequest' })

export type SaveReviewRequest = Schema.Schema.Type<typeof SaveReviewRequestSchema>

export const AppKeySecurityScheme = { in: 'header', name: 'X-VTEX-API-AppKey', type: 'apiKey' }
export const AppTokenSecurityScheme = { in: 'header', name: 'X-VTEX-API-AppToken', type: 'apiKey' }
