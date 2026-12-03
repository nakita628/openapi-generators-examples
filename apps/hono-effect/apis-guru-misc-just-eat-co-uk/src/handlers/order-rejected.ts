import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { OrderRejectedSchema } from '../components'

export const orderRejectedHandler = new Hono().post(
  '/order-rejected',
  sValidator('json', Schema.toStandardSchemaV1(OrderRejectedSchema)),
  (c) => { throw new Error('Not implemented') },
)
