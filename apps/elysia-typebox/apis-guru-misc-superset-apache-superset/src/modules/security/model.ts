import { t, type UnwrapSchema } from 'elysia'

export const SecurityModel = {
  getSecurityCsrf_tokenResponse200: t.Object({ result: t.Optional(t.String()) }),
  getSecurityCsrf_tokenResponse401: t.Object({ message: t.Optional(t.String()) }),
  getSecurityCsrf_tokenResponse500: t.Object({ message: t.Optional(t.String()) }),
  postSecurityLoginBody: t.Object({
    password: t.Optional(
      t.String({ example: 'complex-password', description: 'The password for authentication' }),
    ),
    provider: t.Optional(
      t.UnionEnum(['db', 'ldap'], {
        example: 'db',
        description: 'Choose an authentication provider',
        default: undefined,
      }),
    ),
    refresh: t.Optional(
      t.Boolean({ example: true, description: 'If true a refresh token is provided also' }),
    ),
    username: t.Optional(
      t.String({ example: 'admin', description: 'The username for authentication' }),
    ),
  }),
  postSecurityLoginResponse200: t.Object({
    access_token: t.Optional(t.String()),
    refresh_token: t.Optional(t.String()),
  }),
  postSecurityLoginResponse400: t.Object({ message: t.Optional(t.String()) }),
  postSecurityLoginResponse401: t.Object({ message: t.Optional(t.String()) }),
  postSecurityLoginResponse500: t.Object({ message: t.Optional(t.String()) }),
  postSecurityRefreshResponse200: t.Object({
    access_token: t.Optional(t.String({ description: 'A new refreshed access token' })),
  }),
  postSecurityRefreshResponse401: t.Object({ message: t.Optional(t.String()) }),
  postSecurityRefreshResponse500: t.Object({ message: t.Optional(t.String()) }),
} as const

export type SecurityModel = {
  [k in keyof typeof SecurityModel]: UnwrapSchema<(typeof SecurityModel)[k]>
}
