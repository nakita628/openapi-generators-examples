import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { OrderTimeUpdatedSchema } from '../components'

export const orderTimeUpdatedHandler = new Hono().post(
  '/order-time-updated',
  tbValidator('json', OrderTimeUpdatedSchema),
  (c) => { throw new Error('Not implemented') },
)
