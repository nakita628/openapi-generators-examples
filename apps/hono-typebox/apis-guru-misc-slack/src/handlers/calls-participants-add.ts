import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const callsParticipantsAddHandler = new Hono().post(
  '/calls.participants.add',
  tbValidator('header', Type.Object({ token: Type.String() })),
  tbValidator(
    'form',
    Type.Object({
      id: Type.String({
        description: '`id` returned by the [`calls.add`](/methods/calls.add) method.',
      }),
      users: Type.String({
        description:
          'The list of users to add as participants in the Call. [Read more on how to specify users here](/apis/calls#users).',
      }),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
