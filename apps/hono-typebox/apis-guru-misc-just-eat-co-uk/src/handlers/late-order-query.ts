import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { LateOrderQuerySchema } from '../components'

export const lateOrderQueryHandler = new Hono().post(
  '/late-order-query',
  tbValidator('json', LateOrderQuerySchema),
  (c) => { throw new Error('Not implemented') },
)
