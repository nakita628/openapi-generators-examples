import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const aiAgentDefaultHandler = new Hono().get(
  '/ai_agent_default',
  sValidator(
    'query',
    type({
      mode: "'ask' | 'text_gen' | 'extract' | 'extract_structured'",
      'language?': 'string',
      'model?': 'string',
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
