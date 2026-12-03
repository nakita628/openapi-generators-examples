import { Elysia, t } from 'elysia'
import { LogoutModel } from './model'

export const logout = new Elysia().get('/logout', () => { throw new Error('Not implemented') }, {
  response: { 302: t.Void() },
  detail: { tags: ['Authentication'], operationId: 'getLogout' },
})
