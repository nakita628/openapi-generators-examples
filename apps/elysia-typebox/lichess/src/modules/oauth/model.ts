import { t, type UnwrapSchema } from 'elysia'

export const OauthModel = {
  oauthQuery: t.Object({
    response_type: t.Literal('code'),
    client_id: t.String(),
    redirect_uri: t.String(),
    code_challenge_method: t.Literal('S256'),
    code_challenge: t.String(),
    scope: t.Optional(t.String()),
    username: t.Optional(t.String()),
    state: t.Optional(t.String()),
  }),
} as const

export type OauthModel = { [k in keyof typeof OauthModel]: UnwrapSchema<(typeof OauthModel)[k]> }
