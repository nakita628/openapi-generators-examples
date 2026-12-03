import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const fleetHandler = new Hono().get(
  '/fleet/:fleetname',
  sValidator('param', z.object({ fleetname: z.string() })),
  (c) => { throw new Error('Not implemented') },
)
