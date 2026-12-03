import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const criticsHandler = new Hono().get(
  '/critics/:resource-type.json',
  sValidator('param', v.object({ 'resource-type': v.string() })),
  (c) => { throw new Error('Not implemented') },
)
