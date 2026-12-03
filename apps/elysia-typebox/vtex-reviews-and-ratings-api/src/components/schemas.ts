import { t } from 'elysia'

export const SaveMultipleReviewsRequestSchema = t.Object(
  {
    approved: t.Boolean({ description: 'If the review was approved (`true`) or not (`false`).' }),
    id: t.Optional(t.String({ description: 'Review ID.' })),
    productId: t.String({ description: 'Product ID.' }),
    rating: t.Number({ description: 'Customer rating.' }),
    reviewerName: t.String({ description: 'Reviewer name.' }),
    text: t.String({ description: "Review's text." }),
    title: t.String({ description: "Review's title." }),
    verifiedPurchaser: t.Boolean({
      description: 'If the reviewer is a verified purchaser (`true`) or not (`false`).',
    }),
  },
  {
    example: {
      approved: false,
      productId: '1',
      rating: 4,
      reviewerName: 'Arturo',
      text: 'Great product!',
      title: 'Great product',
      verifiedPurchaser: false,
    },
    title: 'SaveMultipleReviewsRequest',
  },
)

export const SaveReviewRequestSchema = t.Object(
  {
    productId: t.String({ description: 'Product ID.' }),
    rating: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'Customer rating.',
    }),
    reviewerName: t.String({ description: 'Reviewer name.' }),
    text: t.String({ description: "Review's text." }),
    title: t.String({ description: "Review's title." }),
  },
  {
    example: {
      productId: '65444',
      rating: 5,
      reviewerName: 'Arturo',
      text: 'It is the best product that I have seen',
      title: 'Good Product',
    },
    title: 'SaveReviewRequest',
  },
)
