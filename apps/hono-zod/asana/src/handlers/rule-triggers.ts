import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { RuleTriggerRequestSchema } from '../components'

export const ruleTriggersHandler = new Hono().post(
  '/rule_triggers/:rule_trigger_gid/run',
  sValidator('param', z.object({ rule_trigger_gid: z.string() })),
  sValidator('json', z.object({ data: RuleTriggerRequestSchema.exactOptional() })),
  (c) => { throw new Error('Not implemented') },
)
