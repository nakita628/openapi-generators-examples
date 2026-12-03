import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { ProductPriceAddSchema } from '../components'

export const productPriceAddJsonHandler = new Hono().post(
  '/product.price.add.json',
  sValidator('json', Schema.toStandardSchemaV1(ProductPriceAddSchema)),
  (c) => { throw new Error('Not implemented') },
)
