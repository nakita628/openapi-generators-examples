import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const regionSalesHandler = new Hono().get(
  '/regionSales',
  sValidator(
    'query',
    z.object({
      jwt: z.string(),
      brandName: z.string(),
      regionName: z.string(),
      month: z.iso.date(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
