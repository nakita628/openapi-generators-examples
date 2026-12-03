import { Elysia, t } from 'elysia'
import { LogoutModel } from './model'

export const logout = new Elysia().post('/logout', () => { throw new Error('Not implemented') }, {
  response: { 200: t.Void() },
  detail: {
    tags: ['hidden'],
    summary: 'Logout',
    description: 'Log the user out (Invalidate the token)',
    operationId: 'auth.logout',
    security: [{}],
  },
})
