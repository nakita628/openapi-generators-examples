import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const lprHandler = new Hono().put(
  '/lpr/reprocess',
  tbValidator('query', Type.Object({ event_id: Type.String() })),
  (c) => { throw new Error('Not implemented') },
)
