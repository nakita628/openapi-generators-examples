import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { ZoneRulesSchema } from '../components'

export const notQuiteCircularHandler = new Hono().post(
  '/not-quite-circular',
  sValidator(
    'json',
    Schema.toStandardSchemaV1(Schema.Struct({ rules: Schema.optionalKey(ZoneRulesSchema) })),
  ),
  (c) => { throw new Error('Not implemented') },
)
