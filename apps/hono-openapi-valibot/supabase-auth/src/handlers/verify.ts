import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
      v.object({
        token: v.string(),
        type: v.picklist(['signup', 'invite', 'recovery', 'magiclink', 'email_change']),
        redirect_to: v.optional(v.pipe(v.string(), v.url())),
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
      v.partial(
        v.object({
          type: v.picklist([
            'signup',
            'recovery',
            'invite',
            'magiclink',
            'email_change',
            'sms',
            'phone_change',
          ]),
          token: v.string(),
          token_hash: v.pipe(
            v.string(),
            v.description(
              'The hashed value of token. Applicable only if used with `type` and nothing else.\n',
            ),
          ),
          email: v.pipe(
            v.pipe(v.string(), v.email()),
            v.description('Applicable only if `type` is with regards to an email address.\n'),
          ),
          phone: v.pipe(
            v.string(),
            v.description('Applicable only if `type` is with regards to an phone number.\n'),
          ),
          redirect_to: v.pipe(
            v.pipe(v.string(), v.url()),
            v.description(
              '(Optional) URL to redirect back into the app on after verification completes successfully. If not specified will use the "Site URL" configuration option. If not allowed per the allow list it will use the "Site URL" configuration option.\n',
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
