import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { PaymentRequest3dSchema } from '../components'

export const authorise3dHandler = new Hono().post(
  '/authorise3d',
  sValidator('json', Schema.toStandardSchemaV1(PaymentRequest3dSchema)),
  (c) => { throw new Error('Not implemented') },
)
