import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const dailyUsageHandler = new Hono().get(
  '/dailyUsage/:date',
  sValidator('param', z.object({ date: z.iso.date().length(10) })),
  (c) => { throw new Error('Not implemented') },
)
