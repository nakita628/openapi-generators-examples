import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const billingCycleUsageHandler = new Hono().get(
  '/billingCycleUsage/:billingCycle',
  sValidator('param', z.object({ billingCycle: z.iso.date().length(22) })),
  (c) => { throw new Error('Not implemented') },
)
