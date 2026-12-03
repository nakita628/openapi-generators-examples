import { Elysia, t } from 'elysia'
import { AuthorizeModel } from './model'

export const authorize = new Elysia().get('/authorize', ({ query }) => { throw new Error('Not implemented') }, {
  query: AuthorizeModel.getAuthorizeQuery,
  response: { 302: t.Void() },
  detail: {
    tags: ['oauth-client'],
    summary: 'Redirects to an external OAuth provider. Usually for use as clickable links.',
    operationId: 'getAuthorize',
    security: [{ APIKeyAuth: [] }],
  },
})
