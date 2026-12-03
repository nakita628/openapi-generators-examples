import { t, type UnwrapSchema } from 'elysia'

export const FeedbackModel = {
  send_feedbackBody: t.Form({
    message: t.String({ description: 'The message.' }),
    meta: t.Optional(
      t.String({
        description:
          'Extra information set by the client that may be useful to contextualize the feedback (eg. operating system details, browser details, app details, device details).\n',
      }),
    ),
    subject: t.String({ description: 'The subject.' }),
  }),
} as const

export type FeedbackModel = {
  [k in keyof typeof FeedbackModel]: UnwrapSchema<(typeof FeedbackModel)[k]>
}
