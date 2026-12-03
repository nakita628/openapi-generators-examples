import { Elysia, t } from 'elysia'
import { AuthModel } from './model'

export const auth = new Elysia().post('/auth/oauth/token', ({ body }) => { throw new Error('Not implemented') }, {
  body: AuthModel.postAuthOauthTokenBody,
  response: { 200: t.Void(), 400: t.Void(), 401: t.Void(), 402: t.Void(), 500: t.Void() },
  detail: {
    tags: ['auth'],
    summary: 'Send client credentials and get an access token.',
    operationId: 'postAuthOauthToken',
  },
})
