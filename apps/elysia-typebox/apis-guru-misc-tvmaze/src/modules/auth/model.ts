import { t, type UnwrapSchema } from 'elysia'

export const AuthModel = {
  postAuthPollBody: t.Object({ token: t.Optional(t.String()) }),
  postAuthPollResponse200: t.Object({
    apikey: t.Optional(t.String({ description: "The user's API key" })),
    username: t.Optional(t.String({ description: "The user's username" })),
  }),
  postAuthStartBody: t.Object({
    email: t.Optional(t.String({ description: "The user's email address" })),
    email_confirmation: t.Optional(
      t.Boolean({ description: 'Whether to email the user a confirmation link', default: true }),
    ),
  }),
  postAuthStartResponse200: t.Object({
    confirm_url: t.Optional(
      t.String({ description: 'URL where the user can confirm the authentication request' }),
    ),
    token: t.Optional(
      t.String({ description: 'Authentication token to use in the `poll` endpoint' }),
    ),
  }),
  getAuthValidateResponse200: t.Object({
    premium: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description:
          "The user's premium level; 1 for Bronze, 2 for Silver, 3 for Gold; or 0 for none",
      }),
    ),
  }),
} as const

export type AuthModel = { [k in keyof typeof AuthModel]: UnwrapSchema<(typeof AuthModel)[k]> }
