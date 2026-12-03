import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const countryHandler = new Hono().get(
  '/country/:countryCode/sales_tax_jurisdiction',
  sValidator('param', z.object({ countryCode: z.string() })),
  (c) => { throw new Error('Not implemented') },
)
