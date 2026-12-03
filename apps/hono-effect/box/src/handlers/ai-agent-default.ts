import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const aiAgentDefaultHandler = new Hono().get(
  '/ai_agent_default',
  sValidator(
    'query',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        mode: Schema.Literals(['ask', 'text_gen', 'extract', 'extract_structured']),
        language: Schema.optionalKey(Schema.String),
        model: Schema.optionalKey(Schema.String),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
