import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { VerifyAccountRequestSchema } from '../components'

export const verifyAccountHandler = new Hono().post(
  '/verifyAccount/:providerAccountId',
  sValidator(
    'param',
    Schema.toStandardSchemaV1(Schema.Struct({ providerAccountId: Schema.String })),
  ),
  sValidator('json', Schema.toStandardSchemaV1(VerifyAccountRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
