import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { OrderRejectedSchema } from '../components'

export const orderRejectedHandler = new Hono().post(
  '/order-rejected',
  sValidator('json', OrderRejectedSchema),
  (c) => { throw new Error('Not implemented') },
)
