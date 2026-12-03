import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const remindersListHandler = new Hono().get(
  '/reminders.list',
  tbValidator('query', Type.Object({ token: Type.Optional(Type.String()) })),
  (c) => { throw new Error('Not implemented') },
)
