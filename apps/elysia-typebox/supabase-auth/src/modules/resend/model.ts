import { t, type UnwrapSchema } from 'elysia'
import { GoTrueSecuritySchema } from '../../components/schemas'

export const ResendModel = {
  postResendBody: t.Object({
    email: t.Optional(
      t.String({
        format: 'email',
        description: 'Applicable only if `type` is with regards to an email address.\n',
      }),
    ),
    phone: t.Optional(
      t.String({ description: 'Applicable only if `type` is with regards to an phone number.\n' }),
    ),
    type: t.Optional(
      t.UnionEnum(['signup', 'email_change', 'sms', 'phone_change'], { default: undefined }),
    ),
    gotrue_meta_security: t.Optional(GoTrueSecuritySchema),
  }),
  postResendResponse200: t.Object({
    message_id: t.Optional(
      t.String({
        description:
          'Unique ID of the message as reported by the SMS sending provider. Useful for tracking deliverability problems.',
      }),
    ),
  }),
  postResendResponse429: t.Object({
    code: t.Optional(t.Integer({ maximum: 9007199254740991, example: 429 })),
    msg: t.Optional(
      t.String({
        example: 'Too many requests. Please try again in a few seconds.',
        description:
          'A basic message describing the rate limit breach. Do not use as an error code identifier.',
      }),
    ),
  }),
} as const

export type ResendModel = { [k in keyof typeof ResendModel]: UnwrapSchema<(typeof ResendModel)[k]> }
