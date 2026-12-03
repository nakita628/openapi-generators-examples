import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
      z.object({
        token: z.string(),
        type: z.enum(['signup', 'invite', 'recovery', 'magiclink', 'email_change']),
        redirect_to: z.url().exactOptional(),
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
      z.object({
        type: z
          .enum([
            'signup',
            'recovery',
            'invite',
            'magiclink',
            'email_change',
            'sms',
            'phone_change',
          ])
          .exactOptional(),
        token: z.string().exactOptional(),
        token_hash: z
          .string()
          .meta({
            description:
              'The hashed value of token. Applicable only if used with `type` and nothing else.\n',
          })
          .exactOptional(),
        email: z
          .email()
          .meta({ description: 'Applicable only if `type` is with regards to an email address.\n' })
          .exactOptional(),
        phone: z
          .string()
          .meta({ description: 'Applicable only if `type` is with regards to an phone number.\n' })
          .exactOptional(),
        redirect_to: z
          .url()
          .meta({
            description:
              '(Optional) URL to redirect back into the app on after verification completes successfully. If not specified will use the "Site URL" configuration option. If not allowed per the allow list it will use the "Site URL" configuration option.\n',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
