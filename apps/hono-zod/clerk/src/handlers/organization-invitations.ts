import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const organizationInvitationsHandler = new Hono().get(
  '/organization_invitations',
  sValidator(
    'query',
    z.object({
      order_by: z.string().default('-created_at').exactOptional(),
      status: z.enum(['pending', 'accepted', 'revoked', 'expired']).exactOptional(),
      query: z.string().exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(500),
        )
        .default(10)
        .exactOptional(),
      offset: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(0),
        )
        .default(0)
        .exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
