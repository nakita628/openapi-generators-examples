import { t, type UnwrapSchema } from 'elysia'
import { ReviewSegmentResponseSchema } from '../../components/schemas'

export const ReviewIdsModel = {
  review_ids_review_ids_getQuery: t.Object({ ids: t.String({ title: 'Ids' }) }),
  review_ids_review_ids_getResponse200: t.Array(ReviewSegmentResponseSchema, {
    title: 'Response Review Ids Review Ids Get',
  }),
} as const

export type ReviewIdsModel = {
  [k in keyof typeof ReviewIdsModel]: UnwrapSchema<(typeof ReviewIdsModel)[k]>
}
