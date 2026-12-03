import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as z from 'zod'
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
    z.object({
      provider: z.string().regex(/^[a-zA-Z0-9]+$/),
      scopes: z.string().regex(/[^ ]+( +[^ ]+)*/),
      invite_token: z.string().exactOptional(),
      redirect_to: z.url().exactOptional(),
      code_challenge_method: z.enum(['plain', 's256']).exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
