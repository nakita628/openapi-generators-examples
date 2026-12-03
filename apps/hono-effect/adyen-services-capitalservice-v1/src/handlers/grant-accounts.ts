import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const grantAccountsHandler = new Hono().get(
  '/grantAccounts/:id',
  sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
  (c) => { throw new Error('Not implemented') },
)
