import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { RuleTriggerRequestSchema } from '../components'

export const ruleTriggersHandler = new Hono().post(
  '/rule_triggers/:rule_trigger_gid/run',
  sValidator(
    'param',
    Schema.toStandardSchemaV1(Schema.Struct({ rule_trigger_gid: Schema.String })),
  ),
  sValidator(
    'json',
    Schema.toStandardSchemaV1(
      Schema.Struct({ data: Schema.optionalKey(RuleTriggerRequestSchema) }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
