import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const conversationsInviteHandler = new Hono().post(
  '/conversations.invite',
  sValidator('header', v.partial(v.object({ token: v.string() }))),
  sValidator(
    'form',
    v.partial(
      v.object({
        channel: v.pipe(
          v.string(),
          v.description('The ID of the public or private channel to invite user(s) to.'),
        ),
        users: v.pipe(
          v.string(),
          v.description('A comma separated list of user IDs. Up to 1000 users may be listed.'),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
