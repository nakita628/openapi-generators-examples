import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { ProductTaxAddSchema } from '../components'

export const productTaxAddJsonHandler = new Hono().post(
  '/product.tax.add.json',
  sValidator('json', Schema.toStandardSchemaV1(ProductTaxAddSchema)),
  (c) => { throw new Error('Not implemented') },
)
