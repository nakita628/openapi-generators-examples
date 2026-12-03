import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { DeletePayoutMethodRequestSchema } from '../components'

export const deletePayoutMethodsHandler = new Hono().post(
  '/deletePayoutMethods',
  sValidator('json', Schema.toStandardSchemaV1(DeletePayoutMethodRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
