import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { OrderRejectedSchema } from '../components'

export const orderRejectedHandler = new Hono().post(
  '/order-rejected',
  tbValidator('json', OrderRejectedSchema),
  (c) => { throw new Error('Not implemented') },
)
