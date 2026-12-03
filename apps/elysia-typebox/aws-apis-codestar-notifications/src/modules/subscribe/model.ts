import { t, type UnwrapSchema } from 'elysia'
import { TargetAddressSchema, TargetTypeSchema } from '../../components/schemas'

export const SubscribeModel = {
  SubscribeHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  SubscribeBody: t.Object({
    Arn: t.String({
      pattern:
        '^arn:aws[^:\\s]*:codestar-notifications:[^:\\s]+:\\d{12}:notificationrule\\/(.*\\S)?$',
      description:
        'The Amazon Resource Name (ARN) of the notification rule for which you want to create the association.',
    }),
    Target: t.Object(
      {
        TargetType: t.Optional(t.Intersect([TargetTypeSchema, t.Unknown()])),
        TargetAddress: t.Optional(t.Intersect([TargetAddressSchema, t.Unknown()])),
      },
      {
        description:
          'Information about the Chatbot topics or Chatbot clients associated with a notification rule.',
      },
    ),
    ClientRequestToken: t.Optional(
      t.String({
        pattern: '^[\\w:/-]+$',
        minLength: 1,
        maxLength: 256,
        description:
          'An enumeration token that, when provided in a request, returns the next batch of the results.',
      }),
    ),
  }),
} as const

export type SubscribeModel = {
  [k in keyof typeof SubscribeModel]: UnwrapSchema<(typeof SubscribeModel)[k]>
}
