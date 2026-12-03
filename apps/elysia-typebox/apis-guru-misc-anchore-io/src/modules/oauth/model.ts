import { t, type UnwrapSchema } from 'elysia'

export const OauthModel = {
  get_oauth_tokenBody: t.Object({
    client_id: t.Optional(
      t.String({
        description: 'The type of client used for the OAuth token',
        default: 'anonymous',
      }),
    ),
    grant_type: t.Optional(
      t.String({ description: 'OAuth Grant type for token', default: 'password' }),
    ),
    password: t.Optional(t.String({ description: 'Password for corresponding user' })),
    username: t.Optional(t.String({ description: 'User to assign OAuth token to' })),
  }),
} as const

export type OauthModel = { [k in keyof typeof OauthModel]: UnwrapSchema<(typeof OauthModel)[k]> }
