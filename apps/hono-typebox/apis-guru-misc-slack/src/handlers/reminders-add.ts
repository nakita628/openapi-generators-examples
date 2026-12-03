import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const remindersAddHandler = new Hono().post(
  '/reminders.add',
  tbValidator('header', Type.Object({ token: Type.String() })),
  tbValidator(
    'form',
    Type.Object({
      text: Type.String({ description: 'The content of the reminder' }),
      time: Type.String({
        description:
          'When this reminder should happen: the Unix timestamp (up to five years from now), the number of seconds until the reminder (if within 24 hours), or a natural language description (Ex. "in 15 minutes," or "every Thursday")',
      }),
      user: Type.Optional(
        Type.String({
          description:
            'The user who will receive the reminder. If no user is specified, the reminder will go to user who created it.',
        }),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
