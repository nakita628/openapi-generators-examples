import { t, type UnwrapSchema } from 'elysia'

export const UnsubscribeModel = {
  UnsubscribeHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UnsubscribeBody: t.Object({
    Arn: t.String({
      pattern:
        '^arn:aws[^:\\s]*:codestar-notifications:[^:\\s]+:\\d{12}:notificationrule\\/(.*\\S)?$',
      description: 'The Amazon Resource Name (ARN) of the notification rule.',
    }),
    TargetAddress: t.String({
      minLength: 1,
      maxLength: 320,
      description: 'The ARN of the Chatbot topic to unsubscribe from the notification rule.',
    }),
  }),
} as const

export type UnsubscribeModel = {
  [k in keyof typeof UnsubscribeModel]: UnwrapSchema<(typeof UnsubscribeModel)[k]>
}
