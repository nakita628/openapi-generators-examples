import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { ProductImageAddSchema } from '../components'

export const productImageAddJsonHandler = new Hono().post(
  '/product.image.add.json',
  tbValidator('json', ProductImageAddSchema),
  (c) => { throw new Error('Not implemented') },
)
