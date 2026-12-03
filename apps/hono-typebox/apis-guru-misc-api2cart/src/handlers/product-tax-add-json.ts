import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { ProductTaxAddSchema } from '../components'

export const productTaxAddJsonHandler = new Hono().post(
  '/product.tax.add.json',
  tbValidator('json', ProductTaxAddSchema),
  (c) => { throw new Error('Not implemented') },
)
