import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { ProductPriceUpdateSchema } from '../components'

export const productPriceUpdateJsonHandler = new Hono().put(
  '/product.price.update.json',
  sValidator('json', ProductPriceUpdateSchema),
  (c) => { throw new Error('Not implemented') },
)
