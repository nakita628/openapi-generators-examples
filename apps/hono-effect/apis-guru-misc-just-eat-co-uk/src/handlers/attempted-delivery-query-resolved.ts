import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { AttemptedDeliveryResolvedSchema } from '../components'

export const attemptedDeliveryQueryResolvedHandler = new Hono().put(
  '/attempted-delivery-query-resolved',
  sValidator('json', Schema.toStandardSchemaV1(AttemptedDeliveryResolvedSchema)),
  (c) => { throw new Error('Not implemented') },
)
