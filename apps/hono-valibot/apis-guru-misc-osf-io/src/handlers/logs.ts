import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const logsHandler = new Hono().get(
  '/logs/:log_id/',
  sValidator('param', v.object({ log_id: v.string() })),
  (c) => { throw new Error('Not implemented') },
)
