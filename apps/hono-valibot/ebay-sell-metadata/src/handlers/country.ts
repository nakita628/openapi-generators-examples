import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const countryHandler = new Hono().get(
  '/country/:countryCode/sales_tax_jurisdiction',
  sValidator('param', v.object({ countryCode: v.string() })),
  (c) => { throw new Error('Not implemented') },
)
