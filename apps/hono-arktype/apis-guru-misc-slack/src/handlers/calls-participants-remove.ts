import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const callsParticipantsRemoveHandler = new Hono().post(
  '/calls.participants.remove',
  sValidator('header', type({ token: 'string' })),
  sValidator(
    'form',
    type({
      id: type('string').describe('`id` returned by the [`calls.add`](/methods/calls.add) method.'),
      users: type('string').describe(
        'The list of users to remove as participants in the Call. [Read more on how to specify users here](/apis/calls#users).',
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
