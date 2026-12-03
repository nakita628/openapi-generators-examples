import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const remindersDeleteHandler = new Hono().post(
  '/reminders.delete',
  tbValidator('header', Type.Object({ token: Type.Optional(Type.String()) })),
  tbValidator(
    'form',
    Type.Object({
      reminder: Type.Optional(Type.String({ description: 'The ID of the reminder' })),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
