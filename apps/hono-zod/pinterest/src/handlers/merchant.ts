import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const merchantHandler = new Hono().get(
  '/merchant/:merchant_id/status',
  sValidator('param', z.object({ merchant_id: z.string().regex(/^\d+$/) })),
  (c) => { throw new Error('Not implemented') },
)
