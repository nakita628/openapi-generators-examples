import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const teamBillableInfoHandler = new Hono().get(
  '/team.billableInfo',
  sValidator(
    'query',
    Schema.toStandardSchemaV1(
      Schema.Struct({ token: Schema.String, user: Schema.optionalKey(Schema.String) }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
