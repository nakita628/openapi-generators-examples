import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { LateOrderCompensationQuerySchema } from '../components'

export const lateOrderCompensationQueryHandler = new Hono().post(
  '/late-order-compensation-query',
  sValidator('json', LateOrderCompensationQuerySchema),
  (c) => { throw new Error('Not implemented') },
)
