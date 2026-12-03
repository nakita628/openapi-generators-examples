import { t, type UnwrapSchema } from 'elysia'

export const OauthModel = {
  createTokenHeaders: t.Object({ 'zuora-track-id': t.Optional(t.String({ maxLength: 64 })) }),
  createTokenBody: t.Object({
    client_id: t.String({
      minLength: 36,
      maxLength: 36,
      description: 'The Client ID of the OAuth client.\n',
    }),
    client_secret: t.String({
      maxLength: 42,
      description: 'The Client Secret that was displayed when the OAuth client was created.\n',
    }),
    grant_type: t.Literal('client_credentials', {
      description:
        'The OAuth grant type that will be used to generate the token. The value of this parameter must be `client_credentials`.\n',
    }),
  }),
} as const

export type OauthModel = { [k in keyof typeof OauthModel]: UnwrapSchema<(typeof OauthModel)[k]> }
