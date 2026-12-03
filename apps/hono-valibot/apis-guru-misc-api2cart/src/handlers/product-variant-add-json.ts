import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { ProductVariantAddSchema } from '../components'

export const productVariantAddJsonHandler = new Hono().post(
  '/product.variant.add.json',
  sValidator('json', ProductVariantAddSchema),
  (c) => { throw new Error('Not implemented') },
)
