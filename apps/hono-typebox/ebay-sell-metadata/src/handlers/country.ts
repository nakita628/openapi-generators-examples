import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const countryHandler = new Hono().get(
  '/country/:countryCode/sales_tax_jurisdiction',
  tbValidator('param', Type.Object({ countryCode: Type.String() })),
  (c) => { throw new Error('Not implemented') },
)
