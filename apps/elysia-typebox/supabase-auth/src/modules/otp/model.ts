import { t, type UnwrapSchema } from 'elysia'
import { GoTrueSecuritySchema } from '../../components/schemas'

export const OtpModel = {
  postOtpBody: t.Object({
    email: t.Optional(t.String({ format: 'email' })),
    phone: t.Optional(t.String()),
    channel: t.Optional(t.UnionEnum(['sms', 'whatsapp'], { default: undefined })),
    create_user: t.Optional(t.Boolean()),
    data: t.Optional(t.Object({})),
    code_challenge_method: t.Optional(t.UnionEnum(['s256', 'plain'], { default: undefined })),
    code_challenge: t.Optional(t.String()),
    gotrue_meta_security: t.Optional(GoTrueSecuritySchema),
  }),
  postOtpResponse200: t.Object({
    message_id: t.Optional(
      t.String({
        description:
          'Unique ID of the message as reported by the SMS sending provider. Useful for tracking deliverability problems.',
      }),
    ),
  }),
  postOtpResponse429: t.Object({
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

export type OtpModel = { [k in keyof typeof OtpModel]: UnwrapSchema<(typeof OtpModel)[k]> }
