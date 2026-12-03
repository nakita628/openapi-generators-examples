import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { LateOrderQuerySchema } from '../components'

export const lateOrderQueryHandler = new Hono().post(
  '/late-order-query',
  sValidator('json', Schema.toStandardSchemaV1(LateOrderQuerySchema)),
  (c) => { throw new Error('Not implemented') },
)
