import { Elysia, t } from 'elysia'
import { AuthorizeModel } from './model'

export const authorize = new Elysia().post('/authorize', ({ body }) => { throw new Error('Not implemented') }, {
  body: AuthorizeModel.authorizeBody,
  response: {
    200: AuthorizeModel.authorizeResponse200,
    400: t.Void(),
    401: t.Void(),
    403: t.Void(),
    405: t.Void(),
    500: t.Void(),
    503: t.Void(),
  },
  detail: {
    tags: [],
    summary: 'Get a JWT from login + password + API key',
    operationId: 'authorize',
  },
})
