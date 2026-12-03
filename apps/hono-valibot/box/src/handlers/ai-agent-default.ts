import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const aiAgentDefaultHandler = new Hono().get(
  '/ai_agent_default',
  sValidator(
    'query',
    v.object({
      mode: v.picklist(['ask', 'text_gen', 'extract', 'extract_structured']),
      language: v.optional(v.string()),
      model: v.optional(v.string()),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
