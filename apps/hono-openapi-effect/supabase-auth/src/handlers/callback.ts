import { Hono } from 'hono'
import { describeRoute } from 'hono-openapi'
import { OAuthCallbackRedirectResponseResponse } from '../components'

export const callbackHandler = new Hono()
  .get(
    '/callback',
    describeRoute({
      summary: 'Redirects OAuth flow errors to the frontend app.',
      description:
        'When an OAuth sign-in flow fails for any reason, the error message needs to be delivered to the frontend app requesting the flow. This callback delivers the errors as `error` and `error_description` query params. Usually this request is not called directly.\n',
      tags: ['oauth-client'],
      security: [{ APIKeyAuth: [] }],
      responses: { '302': OAuthCallbackRedirectResponseResponse },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/callback',
    describeRoute({
      summary: 'Redirects OAuth flow errors to the frontend app.',
      description:
        'When an OAuth sign-in flow fails for any reason, the error message needs to be delivered to the frontend app requesting the flow. This callback delivers the errors as `error` and `error_description` query params. Usually this request is not called directly.\n',
      tags: ['oauth-client'],
      responses: { '302': OAuthCallbackRedirectResponseResponse },
    }),
    (c) => { throw new Error('Not implemented') },
  )
