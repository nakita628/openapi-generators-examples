import { Elysia, t } from 'elysia'
import { RefreshTokenModel } from './model'

export const refreshToken = new Elysia().post('/refresh_token', ({ body }) => { throw new Error('Not implemented') }, {
  body: RefreshTokenModel.postRefresh_tokenBody,
  response: { 200: t.Void(), 401: t.Void() },
  detail: {
    tags: [],
    summary: 'gets an access_token from a refresh_token.',
    operationId: 'postRefresh_token',
  },
})
