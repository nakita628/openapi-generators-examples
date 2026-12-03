import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { OrderReadyForPreparationSchema } from '../components'

export const orderReadyForPreparationAsyncHandler = new Hono().post(
  '/order-ready-for-preparation-async',
  sValidator('json', Schema.toStandardSchemaV1(OrderReadyForPreparationSchema)),
  (c) => { throw new Error('Not implemented') },
)
