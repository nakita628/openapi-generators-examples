import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const callsParticipantsRemoveHandler = new Hono().post(
  '/calls.participants.remove',
  sValidator('header', v.object({ token: v.string() })),
  sValidator(
    'form',
    v.object({
      id: v.pipe(
        v.string(),
        v.description('`id` returned by the [`calls.add`](/methods/calls.add) method.'),
      ),
      users: v.pipe(
        v.string(),
        v.description(
          'The list of users to remove as participants in the Call. [Read more on how to specify users here](/apis/calls#users).',
        ),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
