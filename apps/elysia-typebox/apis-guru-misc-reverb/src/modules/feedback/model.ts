import { t, type UnwrapSchema } from 'elysia'

export const FeedbackModel = {
  getFeedbackByFeedback_idParams: t.Object({ feedback_id: t.String() }),
} as const

export type FeedbackModel = {
  [k in keyof typeof FeedbackModel]: UnwrapSchema<(typeof FeedbackModel)[k]>
}
