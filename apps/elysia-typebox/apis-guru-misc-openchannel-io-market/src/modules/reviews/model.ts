import { t, type UnwrapSchema } from 'elysia'

export const ReviewsModel = {
  getReviewsQuery: t.Object({
    query: t.Optional(t.String()),
    sort: t.Optional(t.String()),
    pageNumber: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    limit: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
  postReviewsQuery: t.Object({
    appId: t.String(),
    userId: t.String(),
    userAccountId: t.Optional(t.String()),
    headline: t.String(),
    rating: t.Integer({ minimum: 0, maximum: 500 }),
    description: t.String(),
    type: t.Optional(t.String()),
    mustOwnApp: t.Optional(t.Boolean()),
    autoApprove: t.Optional(t.Boolean()),
    customData: t.Optional(t.String()),
  }),
  getReviewsByReviewIdParams: t.Object({ reviewId: t.String() }),
  postReviewsByReviewIdParams: t.Object({ reviewId: t.String() }),
  postReviewsByReviewIdQuery: t.Object({
    userId: t.String(),
    userAccountId: t.String(),
    headline: t.String(),
    rating: t.Integer({ minimum: 0, maximum: 500 }),
    description: t.String(),
    customData: t.Optional(t.String()),
  }),
  deleteReviewsByReviewIdParams: t.Object({ reviewId: t.String() }),
  deleteReviewsByReviewIdQuery: t.Object({
    userId: t.String(),
    userAccountId: t.Optional(t.String()),
  }),
  patchReviewsByReviewIdParams: t.Object({ reviewId: t.String() }),
  patchReviewsByReviewIdQuery: t.Object({
    userId: t.String(),
    userAccountId: t.Optional(t.String()),
    headline: t.Optional(t.String()),
    rating: t.Optional(t.Integer({ minimum: 0, maximum: 500 })),
    description: t.Optional(t.String()),
    customData: t.Optional(t.String()),
  }),
} as const

export type ReviewsModel = {
  [k in keyof typeof ReviewsModel]: UnwrapSchema<(typeof ReviewsModel)[k]>
}
