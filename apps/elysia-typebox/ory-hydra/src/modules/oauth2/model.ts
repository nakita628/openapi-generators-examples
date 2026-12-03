import { t, type UnwrapSchema } from 'elysia'

export const Oauth2Model = {
  getOidcDynamicClientParams: t.Object({ id: t.String() }),
  setOidcDynamicClientParams: t.Object({ id: t.String() }),
  deleteOidcDynamicClientParams: t.Object({ id: t.String() }),
  revokeOAuth2TokenBody: t.Object({
    client_id: t.Optional(t.String()),
    client_secret: t.Optional(t.String()),
    token: t.String(),
  }),
  oauth2TokenExchangeBody: t.Object({
    client_id: t.Optional(t.String()),
    code: t.Optional(t.String()),
    grant_type: t.String(),
    redirect_uri: t.Optional(t.String()),
    refresh_token: t.Optional(t.String()),
  }),
} as const

export type Oauth2Model = { [k in keyof typeof Oauth2Model]: UnwrapSchema<(typeof Oauth2Model)[k]> }
