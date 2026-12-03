import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const adminInviteRequestsApprovedListHandler = new Hono().get(
  '/admin.inviteRequests.approved.list',
  sValidator(
    'query',
    z.object({
      team_id: z.string().exactOptional(),
      cursor: z.string().exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
    }),
  ),
  sValidator('header', z.object({ token: z.string() })),
  (c) => { throw new Error('Not implemented') },
)
