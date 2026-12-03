import { t, type UnwrapSchema } from 'elysia'

export const Oauth2Model = {
  generateTokenBody: t.Object({
    scope: t.Optional(t.String()),
    clientAuthenticationMethod: t.Optional(
      t.UnionEnum(['none', 'private_key_jwt', 'client_secret_basic', 'client_secret_post'], {
        default: undefined,
      }),
    ),
    clientId: t.Optional(t.String()),
    clientSecret: t.Optional(t.String()),
    clientAssertion: t.Optional(t.String()),
    clientAssertionType: t.Optional(t.String()),
  }),
} as const

export type Oauth2Model = { [k in keyof typeof Oauth2Model]: UnwrapSchema<(typeof Oauth2Model)[k]> }
