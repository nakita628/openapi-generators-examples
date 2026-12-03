import { Elysia, t } from 'elysia'
import { UserModel } from './model'

export const user = new Elysia().get('/user', () => { throw new Error('Not implemented') }, {
  response: { 200: t.Void(), 401: t.Void() },
  detail: {
    tags: ['Users'],
    summary: 'Get info about the current user',
    operationId: 'getUser',
    security: [{ bearer: [] }],
  },
})
