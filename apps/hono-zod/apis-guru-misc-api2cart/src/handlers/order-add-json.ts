import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { OrderAddSchema } from '../components'

export const orderAddJsonHandler = new Hono().post(
  '/order.add.json',
  sValidator('json', OrderAddSchema),
  (c) => { throw new Error('Not implemented') },
)
