import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { ProductVariantAddSchema } from '../components'

export const productVariantAddJsonHandler = new Hono().post(
  '/product.variant.add.json',
  sValidator('json', Schema.toStandardSchemaV1(ProductVariantAddSchema)),
  (c) => { throw new Error('Not implemented') },
)
