import { t, type UnwrapSchema } from 'elysia'
import { FeedbackSchema } from '../../components/schemas'

export const SendFeedbackModel = {
  SendFeedback2Query: t.Object({ json: FeedbackSchema }),
  SendFeedbackBody: t.Object({ json: t.Optional(FeedbackSchema) }),
} as const

export type SendFeedbackModel = {
  [k in keyof typeof SendFeedbackModel]: UnwrapSchema<(typeof SendFeedbackModel)[k]>
}
