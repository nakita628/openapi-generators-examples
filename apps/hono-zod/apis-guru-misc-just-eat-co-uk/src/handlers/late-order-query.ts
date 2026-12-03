import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { LateOrderQuerySchema } from '../components'

export const lateOrderQueryHandler = new Hono().post(
  '/late-order-query',
  sValidator('json', LateOrderQuerySchema),
  (c) => { throw new Error('Not implemented') },
)
