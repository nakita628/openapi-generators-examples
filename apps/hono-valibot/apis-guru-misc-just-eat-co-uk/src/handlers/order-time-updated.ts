import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { OrderTimeUpdatedSchema } from '../components'

export const orderTimeUpdatedHandler = new Hono().post(
  '/order-time-updated',
  sValidator('json', OrderTimeUpdatedSchema),
  (c) => { throw new Error('Not implemented') },
)
