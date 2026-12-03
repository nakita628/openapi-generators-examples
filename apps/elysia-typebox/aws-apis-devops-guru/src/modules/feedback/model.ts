import { t, type UnwrapSchema } from 'elysia'
import { InsightFeedbackOptionSchema, InsightIdSchema } from '../../components/schemas'

export const FeedbackModel = {
  PutFeedbackHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  PutFeedbackBody: t.Object({
    InsightFeedback: t.Optional(
      t.Object(
        {
          Id: t.Optional(t.Intersect([InsightIdSchema, t.Unknown()])),
          Feedback: t.Optional(t.Intersect([InsightFeedbackOptionSchema, t.Unknown()])),
        },
        { description: ' Information about insight feedback received from a customer. ' },
      ),
    ),
  }),
  DescribeFeedbackHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  DescribeFeedbackBody: t.Object({
    InsightId: t.Optional(
      t.String({
        pattern: '^[\\w-]*$',
        minLength: 1,
        maxLength: 100,
        description: ' The ID of the insight for which the feedback was provided. ',
      }),
    ),
  }),
} as const

export type FeedbackModel = {
  [k in keyof typeof FeedbackModel]: UnwrapSchema<(typeof FeedbackModel)[k]>
}
