import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const adminInviteRequestsDenyHandler = new Hono().post(
  '/admin.inviteRequests.deny',
  sValidator('header', type({ token: 'string' })),
  sValidator(
    'form',
    type({
      invite_request_id: type('string').describe('ID of the request to invite.'),
      'team_id?': type('string').describe(
        'ID for the workspace where the invite request was made.',
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
