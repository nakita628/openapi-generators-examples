import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const fleetHandler = new Hono().get(
  '/fleet/:fleetname',
  sValidator('param', v.object({ fleetname: v.string() })),
  (c) => { throw new Error('Not implemented') },
)
