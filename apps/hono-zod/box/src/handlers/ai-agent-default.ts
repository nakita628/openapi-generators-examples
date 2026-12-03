import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const aiAgentDefaultHandler = new Hono().get(
  '/ai_agent_default',
  sValidator(
    'query',
    z.object({
      mode: z.enum(['ask', 'text_gen', 'extract', 'extract_structured']),
      language: z.string().exactOptional(),
      model: z.string().exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
