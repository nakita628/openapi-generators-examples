import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const hypetrainHandler = new Hono().get(
  '/hypetrain/status',
  sValidator('query', v.object({ broadcaster_id: v.string() })),
  (c) => { throw new Error('Not implemented') },
)
