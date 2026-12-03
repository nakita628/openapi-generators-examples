import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const remindersCompleteHandler = new Hono().post(
  '/reminders.complete',
  tbValidator('header', Type.Object({ token: Type.Optional(Type.String()) })),
  tbValidator(
    'form',
    Type.Object({
      reminder: Type.Optional(
        Type.String({ description: 'The ID of the reminder to be marked as complete' }),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
