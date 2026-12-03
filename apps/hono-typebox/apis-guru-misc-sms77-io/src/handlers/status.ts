import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const statusHandler = new Hono().get(
  '/status',
  tbValidator('query', Type.Object({ msg_id: Type.String() })),
  (c) => { throw new Error('Not implemented') },
)
