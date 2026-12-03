import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  AccessTokenResponseSchemaSchema,
  RateLimitResponseResponse,
  AccessRefreshTokenRedirectResponseResponse,
} from '../components'

export const verifyHandler = new Hono()
  .get(
    '/verify',
    describeRoute({
      summary:
        'Authenticate by verifying the possession of a one-time token. Usually for use as clickable links.',
      tags: ['auth'],
      security: [{ APIKeyAuth: [] }],
      responses: { '302': AccessRefreshTokenRedirectResponseResponse },
    }),
    validator(
      'query',
      type({
        token: 'string',
        type: "'signup' | 'invite' | 'recovery' | 'magiclink' | 'email_change'",
        'redirect_to?': 'string.url',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/verify',
    describeRoute({
      summary: 'Authenticate by verifying the possession of a one-time token.',
      tags: ['auth'],
      security: [{ APIKeyAuth: [] }],
      responses: {
        '200': {
          description: 'An access and refresh token.',
          content: { 'application/json': { schema: resolver(AccessTokenResponseSchemaSchema) } },
        },
        '429': RateLimitResponseResponse,
      },
    }),
    validator(
      'json',
      type({
        'type?':
          "'signup' | 'recovery' | 'invite' | 'magiclink' | 'email_change' | 'sms' | 'phone_change'",
        'token?': 'string',
        'token_hash?': type('string').describe(
          'The hashed value of token. Applicable only if used with `type` and nothing else.\n',
        ),
        'email?': type('string.email').describe(
          'Applicable only if `type` is with regards to an email address.\n',
        ),
        'phone?': type('string').describe(
          'Applicable only if `type` is with regards to an phone number.\n',
        ),
        'redirect_to?': type('string.url').describe(
          '(Optional) URL to redirect back into the app on after verification completes successfully. If not specified will use the "Site URL" configuration option. If not allowed per the allow list it will use the "Site URL" configuration option.\n',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
