import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { ProductVariantImageAddSchema } from '../components'

export const productVariantImageAddJsonHandler = new Hono().post(
  '/product.variant.image.add.json',
  sValidator('json', ProductVariantImageAddSchema),
  (c) => { throw new Error('Not implemented') },
)
