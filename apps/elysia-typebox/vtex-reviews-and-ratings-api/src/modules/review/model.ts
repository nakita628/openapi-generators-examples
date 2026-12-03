import { t, type UnwrapSchema } from 'elysia'

export const ReviewModel = {
  SaveReviewHeaders: t.Object({
    'content-type': t.String({ default: 'application/json' }),
    accept: t.String({ default: 'application/json' }),
  }),
  SaveReviewResponse200: t.Object(
    {
      approved: t.Optional(
        t.Boolean({ description: 'If the review was approved (`true`) or not (`false`).' }),
      ),
      id: t.Optional(t.String({ description: 'Review ID.' })),
      locale: t.Optional(t.Union([t.String({ description: "Review's locale." }), t.Null()])),
      location: t.Optional(
        t.Union([t.String({ description: "Review's origin location." }), t.Null()]),
      ),
      pastReviews: t.Optional(
        t.Union([t.String({ description: 'Past reviews of the same product.' }), t.Null()]),
      ),
      productId: t.Optional(t.String({ description: 'Product ID.' })),
      rating: t.Optional(t.Number({ description: 'Customer rating.' })),
      reviewDateTime: t.Optional(t.String({ description: "Review's date and time." })),
      reviewerName: t.Optional(t.String({ description: 'Reviewer name.' })),
      searchDate: t.Optional(t.String({ description: "Review's search date." })),
      shopperId: t.Optional(t.String({ description: 'Shopper email.' })),
      sku: t.Optional(t.Union([t.String({ description: 'SKU ID.' }), t.Null()])),
      text: t.Optional(t.String({ description: "Review's text." })),
      title: t.Optional(t.String({ description: "Review's title." })),
      verifiedPurchaser: t.Optional(
        t.Boolean({
          description: 'If the reviewer is a verified purchaser (`true`) or not (`false`).',
        }),
      ),
    },
    {
      example: {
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
      description: '',
    },
  ),
  GetReviewbyReviewIdParams: t.Object({ reviewId: t.String({ example: '1' }) }),
  GetReviewbyReviewIdHeaders: t.Object({
    'content-type': t.String({ default: 'application/json' }),
    accept: t.String({ default: 'application/json' }),
  }),
  GetReviewbyReviewIdResponse200: t.Object(
    {
      approved: t.Optional(
        t.Boolean({ description: 'If the review was approved (`true`) or not (`false`).' }),
      ),
      id: t.Optional(t.String({ description: 'Review ID.' })),
      locale: t.Optional(t.Union([t.String({ description: "Review's locale." }), t.Null()])),
      location: t.Optional(
        t.Union([t.String({ description: "Review's origin location." }), t.Null()]),
      ),
      pastReviews: t.Optional(
        t.Union([t.String({ description: 'Past reviews of the same product.' }), t.Null()]),
      ),
      productId: t.Optional(t.String({ description: 'Product ID.' })),
      rating: t.Optional(t.Number({ description: 'Customer rating.' })),
      reviewDateTime: t.Optional(t.String({ description: "Review's date and time." })),
      reviewerName: t.Optional(t.String({ description: 'Reviewer name.' })),
      searchDate: t.Optional(t.String({ description: "Review's search date." })),
      shopperId: t.Optional(t.String({ description: 'Shopper email.' })),
      sku: t.Optional(t.Union([t.String({ description: 'SKU ID.' }), t.Null()])),
      text: t.Optional(t.String({ description: "Review's text." })),
      title: t.Optional(t.String({ description: "Review's title." })),
      verifiedPurchaser: t.Optional(
        t.Boolean({
          description: 'If the reviewer is a verified purchaser (`true`) or not (`false`).',
        }),
      ),
    },
    {
      example: {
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
      description: '',
    },
  ),
  DeleteReviewParams: t.Object({ reviewId: t.String({ example: '1' }) }),
  DeleteReviewHeaders: t.Object({
    'content-type': t.String({ default: 'application/json' }),
    accept: t.String({ default: 'application/json' }),
  }),
  DeleteReviewResponse200: t.Boolean({
    example: true,
    description: 'If the review was deleted (`true`) or not (`false`).',
  }),
  EditReviewParams: t.Object({
    reviewId: t.String({ example: '5323fdaa-c012-11ec-835d-0ebee58edbb3' }),
  }),
  EditReviewHeaders: t.Object({
    'content-type': t.String({ default: 'application/json' }),
    accept: t.String({ default: 'application/json' }),
  }),
  EditReviewBody: t.Object(
    {
      locale: t.Optional(t.Union([t.String({ description: "Review's locale." }), t.Null()])),
      productId: t.String({ description: 'Product ID.' }),
      rating: t.Number({ description: 'Customer rating.' }),
      reviewerName: t.String({ description: 'Reviewer name.' }),
      shopperId: t.Optional(t.String({ description: 'Shopper email.' })),
      text: t.String({ description: "Review's text." }),
      title: t.String({ description: "Review's title." }),
      verifiedPurchaser: t.Optional(
        t.Boolean({
          description: 'If the reviewer is a verified purchaser (`true`) or not (`false`).',
        }),
      ),
    },
    {
      example: {
        locale: 'en-US',
        productId: '1',
        rating: 5,
        reviewerName: 'Arturo',
        shopperId: 'user@email.com',
        text: 'Great product.',
        title: 'Great product',
        verifiedPurchaser: false,
      },
      description: '',
    },
  ),
  EditReviewResponse200: t.Object(
    {
      approved: t.Optional(
        t.Boolean({ description: 'If the review was approved (`true`) or not (`false`).' }),
      ),
      id: t.Optional(t.String({ description: 'Review ID.' })),
      locale: t.Optional(t.Union([t.String({ description: "Review's locale." }), t.Null()])),
      location: t.Optional(
        t.Union([t.String({ description: "Review's origin location." }), t.Null()]),
      ),
      pastReviews: t.Optional(
        t.Union([t.String({ description: 'Past reviews of the same product.' }), t.Null()]),
      ),
      productId: t.Optional(t.String({ description: 'Product ID.' })),
      rating: t.Optional(t.Number({ description: 'Customer rating.' })),
      reviewDateTime: t.Optional(t.String({ description: "Review's date and time." })),
      reviewerName: t.Optional(t.String({ description: 'Reviewer name.' })),
      searchDate: t.Optional(t.String({ description: "Review's search date." })),
      shopperId: t.Optional(t.String({ description: 'Shopper email.' })),
      sku: t.Optional(t.Union([t.String({ description: 'SKU ID.' }), t.Null()])),
      text: t.Optional(t.String({ description: "Review's text." })),
      title: t.Optional(t.String({ description: "Review's title." })),
      verifiedPurchaser: t.Optional(
        t.Boolean({
          description: 'If the reviewer is a verified purchaser (`true`) or not (`false`).',
        }),
      ),
    },
    {
      example: {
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
      description: '',
    },
  ),
} as const

export type ReviewModel = { [k in keyof typeof ReviewModel]: UnwrapSchema<(typeof ReviewModel)[k]> }
