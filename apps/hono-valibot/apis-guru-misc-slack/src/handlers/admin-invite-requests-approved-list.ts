import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const adminInviteRequestsApprovedListHandler = new Hono().get(
  '/admin.inviteRequests.approved.list',
  sValidator(
    'query',
    v.partial(
      v.object({
        team_id: v.string(),
        cursor: v.string(),
        limit: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
  ),
  sValidator('header', v.object({ token: v.string() })),
  (c) => { throw new Error('Not implemented') },
)
