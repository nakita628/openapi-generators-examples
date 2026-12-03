import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { ProductAddSchema } from '../components'

export const productAddJsonHandler = new Hono().post(
  '/product.add.json',
  sValidator('json', ProductAddSchema),
  (c) => { throw new Error('Not implemented') },
)
