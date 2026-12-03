import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { ProductImageAddSchema } from '../components'

export const productImageAddJsonHandler = new Hono().post(
  '/product.image.add.json',
  sValidator('json', ProductImageAddSchema),
  (c) => { throw new Error('Not implemented') },
)
