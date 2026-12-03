import { Hono } from 'hono'
import { postRuleTriggersRuleTriggerGidRunHandler } from '../routes'

export const ruleTriggersHandler = new Hono().post(
  '/rule_triggers/:rule_trigger_gid/run',
  postRuleTriggersRuleTriggerGidRunHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
)
