import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { ProductTaxAddSchema } from '../components'

export const productTaxAddJsonHandler = new Hono().post(
  '/product.tax.add.json',
  sValidator('json', ProductTaxAddSchema),
  (c) => { throw new Error('Not implemented') },
)
