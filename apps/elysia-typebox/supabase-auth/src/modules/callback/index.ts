import { Elysia, t } from 'elysia'
import { CallbackModel } from './model'

export const callback = new Elysia()
  .get('/callback', () => { throw new Error('Not implemented') }, {
    response: { 302: t.Void() },
    detail: {
      tags: ['oauth-client'],
      summary: 'Redirects OAuth flow errors to the frontend app.',
      description:
        'When an OAuth sign-in flow fails for any reason, the error message needs to be delivered to the frontend app requesting the flow. This callback delivers the errors as `error` and `error_description` query params. Usually this request is not called directly.\n',
      operationId: 'getCallback',
      security: [{ APIKeyAuth: [] }],
    },
  })
  .post('/callback', () => { throw new Error('Not implemented') }, {
    response: { 302: t.Void() },
    detail: {
      tags: ['oauth-client'],
      summary: 'Redirects OAuth flow errors to the frontend app.',
      description:
        'When an OAuth sign-in flow fails for any reason, the error message needs to be delivered to the frontend app requesting the flow. This callback delivers the errors as `error` and `error_description` query params. Usually this request is not called directly.\n',
      operationId: 'postCallback',
    },
  })
