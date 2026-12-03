import { Elysia, t } from 'elysia'
import { AuthModel } from './model'

export const auth = new Elysia().post('/auth/logout', () => { throw new Error('Not implemented') }, {
  response: {
    200: AuthModel.authLogoutResponse200,
    401: t.Void(),
    405: t.Void(),
    429: t.Void(),
    500: t.Void(),
  },
  detail: {
    tags: [],
    summary: 'Revoke the current API session',
    description:
      "Flags the api_sessions row matching the token's jti as revoked — the JWT is then rejected on every endpoint until it expires. Legacy tokens without a session row invalidate the user's single legacy API session instead.",
    operationId: 'authLogout',
  },
})
