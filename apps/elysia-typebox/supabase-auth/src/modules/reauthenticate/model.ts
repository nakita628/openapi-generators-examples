import { t, type UnwrapSchema } from 'elysia'

export const ReauthenticateModel = {
  postReauthenticateResponse200: t.Object({}),
  postReauthenticateResponse429: t.Object({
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

export type ReauthenticateModel = {
  [k in keyof typeof ReauthenticateModel]: UnwrapSchema<(typeof ReauthenticateModel)[k]>
}
