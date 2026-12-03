import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { LateOrderCompensationQuerySchema } from '../components'

export const lateOrderCompensationQueryHandler = new Hono().post(
  '/late-order-compensation-query',
  tbValidator('json', LateOrderCompensationQuerySchema),
  (c) => { throw new Error('Not implemented') },
)
