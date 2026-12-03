import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { ProductPriceUpdateSchema } from '../components'

export const productPriceUpdateJsonHandler = new Hono().put(
  '/product.price.update.json',
  sValidator('json', Schema.toStandardSchemaV1(ProductPriceUpdateSchema)),
  (c) => { throw new Error('Not implemented') },
)
