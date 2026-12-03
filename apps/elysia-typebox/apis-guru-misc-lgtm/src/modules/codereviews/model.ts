import { t, type UnwrapSchema } from 'elysia'
import { CodeReviewSchema } from '../../components/schemas'

export const CodereviewsModel = {
  requestReviewParams: t.Object({
    'project-id': t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  requestReviewQuery: t.Object({
    base: t.String(),
    'external-id': t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    'review-url': t.Optional(t.String()),
    'callback-url': t.Optional(t.String()),
    'callback-secret': t.Optional(t.String()),
  }),
  requestReviewBody: t.Uint8Array(),
  getCodeReviewParams: t.Object({ 'review-id': t.String() }),
  getCodeReviewResponse200: t.Array(CodeReviewSchema),
} as const

export type CodereviewsModel = {
  [k in keyof typeof CodereviewsModel]: UnwrapSchema<(typeof CodereviewsModel)[k]>
}
