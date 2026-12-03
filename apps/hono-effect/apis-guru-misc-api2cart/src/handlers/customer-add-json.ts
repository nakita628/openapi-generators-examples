import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { CustomerAddSchema } from '../components'

export const customerAddJsonHandler = new Hono().post(
  '/customer.add.json',
  sValidator('json', Schema.toStandardSchemaV1(CustomerAddSchema)),
  (c) => { throw new Error('Not implemented') },
)
