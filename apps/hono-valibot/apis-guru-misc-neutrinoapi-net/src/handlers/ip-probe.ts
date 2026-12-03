import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const ipProbeHandler = new Hono().get(
  '/ip-probe',
  sValidator('query', v.object({ ip: v.string() })),
  (c) => { throw new Error('Not implemented') },
)
