import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const adminInviteRequestsApproveHandler = new Hono().post(
  '/admin.inviteRequests.approve',
  sValidator('header', z.object({ token: z.string() })),
  sValidator(
    'form',
    z.object({
      invite_request_id: z.string().meta({ description: 'ID of the request to invite.' }),
      team_id: z
        .string()
        .meta({ description: 'ID for the workspace where the invite request was made.' })
        .exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
