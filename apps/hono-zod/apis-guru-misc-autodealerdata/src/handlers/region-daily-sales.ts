import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const regionDailySalesHandler = new Hono().get(
  '/regionDailySales',
  sValidator(
    'query',
    z.object({ jwt: z.string(), brandName: z.string(), regionName: z.string(), day: z.iso.date() }),
  ),
  (c) => { throw new Error('Not implemented') },
)
