import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const statusHandler = new Hono().get(
  '/status',
  sValidator('query', v.object({ msg_id: v.string() })),
  (c) => { throw new Error('Not implemented') },
)
