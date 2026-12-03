import { t, type UnwrapSchema } from 'elysia'

export const VerifyModel = {
  getVerifyQuery: t.Object({
    token: t.String(),
    type: t.UnionEnum(['signup', 'invite', 'recovery', 'magiclink', 'email_change'], {
      default: undefined,
    }),
    redirect_to: t.Optional(t.String({ format: 'uri' })),
  }),
  postVerifyBody: t.Object({
    type: t.Optional(
      t.UnionEnum(
        ['signup', 'recovery', 'invite', 'magiclink', 'email_change', 'sms', 'phone_change'],
        { default: undefined },
      ),
    ),
    token: t.Optional(t.String()),
    token_hash: t.Optional(
      t.String({
        description:
          'The hashed value of token. Applicable only if used with `type` and nothing else.\n',
      }),
    ),
    email: t.Optional(
      t.String({
        format: 'email',
        description: 'Applicable only if `type` is with regards to an email address.\n',
      }),
    ),
    phone: t.Optional(
      t.String({ description: 'Applicable only if `type` is with regards to an phone number.\n' }),
    ),
    redirect_to: t.Optional(
      t.String({
        format: 'uri',
        description:
          '(Optional) URL to redirect back into the app on after verification completes successfully. If not specified will use the "Site URL" configuration option. If not allowed per the allow list it will use the "Site URL" configuration option.\n',
      }),
    ),
  }),
  postVerifyResponse429: t.Object({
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

export type VerifyModel = { [k in keyof typeof VerifyModel]: UnwrapSchema<(typeof VerifyModel)[k]> }
