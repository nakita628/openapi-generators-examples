import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const rootHandler = new Hono().get(
  '/',
  sValidator('param', v.object({ path: v.string() })),
  (c) => { throw new Error('Not implemented') },
)
