import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { LateOrderCompensationQuerySchema } from '../components'

export const lateOrderCompensationQueryHandler = new Hono().post(
  '/late-order-compensation-query',
  sValidator('json', Schema.toStandardSchemaV1(LateOrderCompensationQuerySchema)),
  (c) => { throw new Error('Not implemented') },
)
