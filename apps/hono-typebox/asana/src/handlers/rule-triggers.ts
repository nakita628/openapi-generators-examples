import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { RuleTriggerRequestSchema } from '../components'

export const ruleTriggersHandler = new Hono().post(
  '/rule_triggers/:rule_trigger_gid/run',
  tbValidator('param', Type.Object({ rule_trigger_gid: Type.String() })),
  tbValidator('json', Type.Object({ data: Type.Optional(RuleTriggerRequestSchema) })),
  (c) => { throw new Error('Not implemented') },
)
