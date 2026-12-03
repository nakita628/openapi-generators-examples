import { t, type UnwrapSchema } from 'elysia'

export const OauthModel = {
  authorizeQuery: t.Object({
    client_id: t.String({ minLength: 1 }),
    redirect_uri: t.String({ minLength: 1 }),
    response_type: t.Optional(t.String()),
    code_challenge: t.Optional(t.String()),
    code_challenge_method: t.Optional(t.String()),
    resource: t.Optional(t.String()),
    state: t.Optional(t.String()),
  }),
  getAuthorizeContextQuery: t.Object({
    client_id: t.String({ minLength: 1 }),
    redirect_uri: t.String({ minLength: 1 }),
  }),
  revokeBody: t.Object({ token: t.Optional(t.String()), client_id: t.Optional(t.String()) }),
  tokenBody: t.Object({
    grant_type: t.Optional(t.String()),
    code: t.Optional(t.String()),
    redirect_uri: t.Optional(t.String()),
    client_id: t.Optional(t.String()),
    code_verifier: t.Optional(t.String()),
    refresh_token: t.Optional(t.String()),
  }),
} as const

export type OauthModel = { [k in keyof typeof OauthModel]: UnwrapSchema<(typeof OauthModel)[k]> }
