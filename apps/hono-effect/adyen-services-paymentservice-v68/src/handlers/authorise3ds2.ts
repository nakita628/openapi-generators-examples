import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { PaymentRequest3ds2Schema } from '../components'

export const authorise3ds2Handler = new Hono().post(
  '/authorise3ds2',
  sValidator('json', Schema.toStandardSchemaV1(PaymentRequest3ds2Schema)),
  (c) => { throw new Error('Not implemented') },
)
