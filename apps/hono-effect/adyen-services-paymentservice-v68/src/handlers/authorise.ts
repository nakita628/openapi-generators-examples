import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { PaymentRequestSchema } from '../components'

export const authoriseHandler = new Hono().post(
  '/authorise',
  sValidator('json', Schema.toStandardSchemaV1(PaymentRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
