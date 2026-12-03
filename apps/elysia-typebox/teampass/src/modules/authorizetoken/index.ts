import { Elysia, t } from 'elysia'
import { AuthorizetokenModel } from './model'

export const authorizetoken = new Elysia().post('/authorizeToken', ({ body }) => { throw new Error('Not implemented') }, {
  body: AuthorizetokenModel.authorizeTokenBody,
  response: {
    200: AuthorizetokenModel.authorizeTokenResponse200,
    400: t.Void(),
    401: t.Void(),
    403: t.Void(),
    405: t.Void(),
    500: t.Void(),
    503: t.Void(),
  },
  detail: {
    tags: [],
    summary: 'Get a JWT from a Personal Access Token (OAuth2/SSO users)',
    operationId: 'authorizeToken',
  },
})
