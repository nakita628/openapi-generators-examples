import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const meshHandler = new Hono().get(
  '/mesh',
  sValidator('query', v.object({ network: v.string(), name: v.string() })),
  (c) => { throw new Error('Not implemented') },
)
