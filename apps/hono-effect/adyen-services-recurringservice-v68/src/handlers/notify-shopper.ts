import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { NotifyShopperRequestSchema } from '../components'

export const notifyShopperHandler = new Hono().post(
  '/notifyShopper',
  sValidator('json', Schema.toStandardSchemaV1(NotifyShopperRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
