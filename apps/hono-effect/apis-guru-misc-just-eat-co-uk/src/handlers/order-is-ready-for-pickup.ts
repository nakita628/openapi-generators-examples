import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { ReadyForPickupSchema } from '../components'

export const orderIsReadyForPickupHandler = new Hono().put(
  '/order-is-ready-for-pickup',
  sValidator('json', Schema.toStandardSchemaV1(ReadyForPickupSchema)),
  (c) => { throw new Error('Not implemented') },
)
