import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { AttemptedDeliveryResponseReceivedSchema } from '../components'

export const redeliveryRequestedHandler = new Hono().put(
  '/redelivery-requested',
  sValidator('json', Schema.toStandardSchemaV1(AttemptedDeliveryResponseReceivedSchema)),
  (c) => { throw new Error('Not implemented') },
)
