import { Elysia, t } from 'elysia'
import { LogoutModel } from './model'

export const logout = new Elysia().post('/logout', () => { throw new Error('Not implemented') }, {
  response: { 200: t.Void() },
  detail: {
    tags: ['Authentication'],
    summary: 'Log out',
    description: 'Log out by deleting your token off the server.',
    operationId: 'postLogout',
  },
})
