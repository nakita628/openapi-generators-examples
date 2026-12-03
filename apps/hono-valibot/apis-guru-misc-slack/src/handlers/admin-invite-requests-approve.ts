import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const adminInviteRequestsApproveHandler = new Hono().post(
  '/admin.inviteRequests.approve',
  sValidator('header', v.object({ token: v.string() })),
  sValidator(
    'form',
    v.object({
      invite_request_id: v.pipe(v.string(), v.description('ID of the request to invite.')),
      team_id: v.optional(
        v.pipe(
          v.string(),
          v.description('ID for the workspace where the invite request was made.'),
        ),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
