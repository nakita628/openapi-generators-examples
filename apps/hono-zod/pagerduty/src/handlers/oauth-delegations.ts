import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const oauthDelegationsHandler = new Hono()
  .delete(
    '/oauth_delegations',
    sValidator('query', z.object({ user_id: z.string(), type: z.enum(['mobile', 'web']) })),
    sValidator(
      'header',
      z.object({
        accept: z.string().default('application/vnd.pagerduty+json;version=2'),
        'content-type': z.literal('application/json').default('application/json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/oauth_delegations/revocation_requests/status',
    sValidator(
      'query',
      z.object({ requested_at_end: z.iso.datetime({ offset: true }).exactOptional() }),
    ),
    sValidator(
      'header',
      z.object({
        accept: z.string().default('application/vnd.pagerduty+json;version=2'),
        'content-type': z.literal('application/json').default('application/json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
