import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const countryHandler = new Hono().get(
  '/country/:countryCode/sales_tax_jurisdiction',
  sValidator('param', type({ countryCode: 'string' })),
  (c) => { throw new Error('Not implemented') },
)
