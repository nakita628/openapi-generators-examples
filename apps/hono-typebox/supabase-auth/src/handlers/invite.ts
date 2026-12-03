import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const inviteHandler = new Hono().post(
  '/invite',
  tbValidator('json', Type.Object({ email: Type.String(), data: Type.Optional(Type.Object({})) })),
  (c) => { throw new Error('Not implemented') },
)
