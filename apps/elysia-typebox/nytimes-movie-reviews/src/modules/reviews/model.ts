import { t, type UnwrapSchema } from 'elysia'
import { MovieSchema } from '../../components/schemas'

export const ReviewsModel = {
  getReviewsSearchJsonQuery: t.Object({
    query: t.Optional(t.String()),
    'critics-pick': t.Optional(t.UnionEnum(['Y', 'N'], { default: undefined })),
    reviewer: t.Optional(t.String()),
    'publication-date': t.Optional(t.String()),
    'opening-date': t.Optional(t.String()),
    offset: t.Optional(t.Integer({ maximum: 9007199254740991, default: 20 })),
    order: t.Optional(t.String()),
  }),
  getReviewsSearchJsonResponse200: t.Object({
    copyright: t.Optional(t.String()),
    num_results: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    results: t.Optional(t.Array(MovieSchema)),
    status: t.Optional(t.String()),
  }),
} as const

export type ReviewsModel = {
  [k in keyof typeof ReviewsModel]: UnwrapSchema<(typeof ReviewsModel)[k]>
}
