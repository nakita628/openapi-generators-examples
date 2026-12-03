import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { ProductVariantAddSchema } from '../components'

export const productVariantAddJsonHandler = new Hono().post(
  '/product.variant.add.json',
  tbValidator('json', ProductVariantAddSchema),
  (c) => { throw new Error('Not implemented') },
)
