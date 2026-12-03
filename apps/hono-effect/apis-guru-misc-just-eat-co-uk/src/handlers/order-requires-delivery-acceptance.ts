import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { ConnectorderListSchema } from '../components'

export const orderRequiresDeliveryAcceptanceHandler = new Hono().put(
  '/order-requires-delivery-acceptance',
  sValidator('json', Schema.toStandardSchemaV1(ConnectorderListSchema)),
  (c) => { throw new Error('Not implemented') },
)
