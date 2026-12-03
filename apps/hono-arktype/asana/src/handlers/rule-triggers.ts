import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { RuleTriggerRequestSchema } from '../components'

export const ruleTriggersHandler = new Hono().post(
  '/rule_triggers/:rule_trigger_gid/run',
  sValidator('param', type({ rule_trigger_gid: 'string' })),
  sValidator('json', type({ 'data?': RuleTriggerRequestSchema })),
  (c) => { throw new Error('Not implemented') },
)
