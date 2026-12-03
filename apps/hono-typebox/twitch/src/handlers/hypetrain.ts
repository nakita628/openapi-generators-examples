import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const hypetrainHandler = new Hono().get(
  '/hypetrain/status',
  tbValidator('query', Type.Object({ broadcaster_id: Type.String() })),
  (c) => { throw new Error('Not implemented') },
)
