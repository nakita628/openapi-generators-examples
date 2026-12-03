import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const callsParticipantsRemoveHandler = new Hono().post(
  '/calls.participants.remove',
  sValidator('header', z.object({ token: z.string() })),
  sValidator(
    'form',
    z.object({
      id: z
        .string()
        .meta({ description: '`id` returned by the [`calls.add`](/methods/calls.add) method.' }),
      users: z
        .string()
        .meta({
          description:
            'The list of users to remove as participants in the Call. [Read more on how to specify users here](/apis/calls#users).',
        }),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
