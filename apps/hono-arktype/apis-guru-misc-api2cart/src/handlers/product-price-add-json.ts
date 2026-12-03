import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { ProductPriceAddSchema } from '../components'

export const productPriceAddJsonHandler = new Hono().post(
  '/product.price.add.json',
  sValidator('json', ProductPriceAddSchema),
  (c) => { throw new Error('Not implemented') },
)
