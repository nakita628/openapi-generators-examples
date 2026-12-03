import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { BetSlipRequestSchema } from '../components'

export const betslipsHandler = new Hono().post(
  '/betslips',
  sValidator(
    'query',
    Schema.toStandardSchemaV1(Schema.Struct({ expanded: Schema.optionalKey(Schema.String) })),
  ),
  sValidator(
    'header',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        apikey: Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9]{19,50}$/)),
        apisecret: Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9]{19,50}$/)),
      }),
    ),
  ),
  sValidator('json', Schema.toStandardSchemaV1(BetSlipRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
