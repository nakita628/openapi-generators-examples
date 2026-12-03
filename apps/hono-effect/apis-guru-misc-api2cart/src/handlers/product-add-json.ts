import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { ProductAddSchema } from '../components'

export const productAddJsonHandler = new Hono().post(
  '/product.add.json',
  sValidator('json', Schema.toStandardSchemaV1(ProductAddSchema)),
  (c) => { throw new Error('Not implemented') },
)
