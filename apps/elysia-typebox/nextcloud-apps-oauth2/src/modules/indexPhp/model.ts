import { t, type UnwrapSchema } from 'elysia'

export const IndexPhpModel = {
  loginRedirectorAuthorizeQuery: t.Object({
    client_id: t.String(),
    state: t.String(),
    response_type: t.String(),
    redirect_uri: t.Optional(t.String({ default: '' })),
  }),
  oauthApiGetTokenBody: t.Object({
    grant_type: t.UnionEnum(['authorization_code', 'refresh_token'], {
      description: 'Token type that should be granted',
      default: undefined,
    }),
    code: t.Optional(t.Union([t.String({ description: 'Code of the flow' }), t.Null()])),
    refresh_token: t.Optional(t.Union([t.String({ description: 'Refresh token' }), t.Null()])),
    client_id: t.Optional(t.Union([t.String({ description: 'Client ID' }), t.Null()])),
    client_secret: t.Optional(t.Union([t.String({ description: 'Client secret' }), t.Null()])),
  }),
  oauthApiGetTokenResponse200: t.Object({
    access_token: t.String(),
    token_type: t.String(),
    expires_in: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    refresh_token: t.String(),
    user_id: t.String(),
    'x.nc-gss.secondary_url': t.Optional(t.Union([t.String(), t.Null()])),
  }),
  oauthApiGetTokenResponse400: t.Object({ error: t.String() }),
} as const

export type IndexPhpModel = {
  [k in keyof typeof IndexPhpModel]: UnwrapSchema<(typeof IndexPhpModel)[k]>
}
