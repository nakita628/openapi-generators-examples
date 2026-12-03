import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { type } from 'arktype'
import { OAuthAuthorizeRedirectResponseResponse } from '../components'

export const authorizeHandler = new Hono().get(
  '/authorize',
  describeRoute({
    summary: 'Redirects to an external OAuth provider. Usually for use as clickable links.',
    tags: ['oauth-client'],
    security: [{ APIKeyAuth: [] }],
    responses: { '302': OAuthAuthorizeRedirectResponseResponse },
  }),
  validator(
    'query',
    type({
      provider: type('string').and(/^[a-zA-Z0-9]+$/),
      scopes: type('string').and(/[^ ]+( +[^ ]+)*/),
      'invite_token?': 'string',
      'redirect_to?': 'string.url',
      'code_challenge_method?': "'plain' | 's256'",
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
