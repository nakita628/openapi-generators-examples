import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { AttemptedDeliveryCreatedSchema } from '../components'

export const deliveryFailedHandler = new Hono().put(
  '/delivery-failed',
  sValidator('json', Schema.toStandardSchemaV1(AttemptedDeliveryCreatedSchema)),
  (c) => { throw new Error('Not implemented') },
)
