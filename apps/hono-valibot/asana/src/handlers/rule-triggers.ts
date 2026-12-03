import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { RuleTriggerRequestSchema } from '../components'

export const ruleTriggersHandler = new Hono().post(
  '/rule_triggers/:rule_trigger_gid/run',
  sValidator('param', v.object({ rule_trigger_gid: v.string() })),
  sValidator('json', v.partial(v.object({ data: RuleTriggerRequestSchema }))),
  (c) => { throw new Error('Not implemented') },
)
