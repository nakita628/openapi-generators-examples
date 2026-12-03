import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { OrderTimeUpdatedSchema } from '../components'

export const orderTimeUpdatedHandler = new Hono().post(
  '/order-time-updated',
  sValidator('json', Schema.toStandardSchemaV1(OrderTimeUpdatedSchema)),
  (c) => { throw new Error('Not implemented') },
)
