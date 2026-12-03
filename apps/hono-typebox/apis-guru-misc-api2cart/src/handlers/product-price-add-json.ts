import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { ProductPriceAddSchema } from '../components'

export const productPriceAddJsonHandler = new Hono().post(
  '/product.price.add.json',
  tbValidator('json', ProductPriceAddSchema),
  (c) => { throw new Error('Not implemented') },
)
