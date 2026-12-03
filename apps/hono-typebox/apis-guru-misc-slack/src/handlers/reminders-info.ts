import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const remindersInfoHandler = new Hono().get(
  '/reminders.info',
  tbValidator(
    'query',
    Type.Object({ token: Type.Optional(Type.String()), reminder: Type.Optional(Type.String()) }),
  ),
  (c) => { throw new Error('Not implemented') },
)
