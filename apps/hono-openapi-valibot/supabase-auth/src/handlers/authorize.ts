import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as v from 'valibot'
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
    v.object({
      provider: v.pipe(v.string(), v.regex(/^[a-zA-Z0-9]+$/)),
      scopes: v.pipe(v.string(), v.regex(/[^ ]+( +[^ ]+)*/)),
      invite_token: v.optional(v.string()),
      redirect_to: v.optional(v.pipe(v.string(), v.url())),
      code_challenge_method: v.optional(v.picklist(['plain', 's256'])),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
