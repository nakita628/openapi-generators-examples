import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { ProductVariantImageAddSchema } from '../components'

export const productVariantImageAddJsonHandler = new Hono().post(
  '/product.variant.image.add.json',
  sValidator('json', Schema.toStandardSchemaV1(ProductVariantImageAddSchema)),
  (c) => { throw new Error('Not implemented') },
)
