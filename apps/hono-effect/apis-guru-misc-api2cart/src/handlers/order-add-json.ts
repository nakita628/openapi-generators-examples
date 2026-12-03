import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { OrderAddSchema } from '../components'

export const orderAddJsonHandler = new Hono().post(
  '/order.add.json',
  sValidator('json', Schema.toStandardSchemaV1(OrderAddSchema)),
  (c) => { throw new Error('Not implemented') },
)
