import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { ProductAddSchema } from '../components'

export const productAddJsonHandler = new Hono().post(
  '/product.add.json',
  tbValidator('json', ProductAddSchema),
  (c) => { throw new Error('Not implemented') },
)
