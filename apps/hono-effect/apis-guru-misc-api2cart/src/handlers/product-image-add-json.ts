import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { ProductImageAddSchema } from '../components'

export const productImageAddJsonHandler = new Hono().post(
  '/product.image.add.json',
  sValidator('json', Schema.toStandardSchemaV1(ProductImageAddSchema)),
  (c) => { throw new Error('Not implemented') },
)
