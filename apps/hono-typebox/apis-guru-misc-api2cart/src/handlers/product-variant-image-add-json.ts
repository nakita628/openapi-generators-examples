import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { ProductVariantImageAddSchema } from '../components'

export const productVariantImageAddJsonHandler = new Hono().post(
  '/product.variant.image.add.json',
  tbValidator('json', ProductVariantImageAddSchema),
  (c) => { throw new Error('Not implemented') },
)
