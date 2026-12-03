import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { ProductPriceUpdateSchema } from '../components'

export const productPriceUpdateJsonHandler = new Hono().put(
  '/product.price.update.json',
  tbValidator('json', ProductPriceUpdateSchema),
  (c) => { throw new Error('Not implemented') },
)
