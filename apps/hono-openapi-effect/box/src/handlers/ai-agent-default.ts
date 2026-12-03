import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import { AiAgentSchema, ClientErrorSchema } from '../components'

export const aiAgentDefaultHandler = new Hono().get(
  '/ai_agent_default',
  describeRoute({
    operationId: 'get_ai_agent_default',
    summary: 'Get AI agent default configuration',
    description: 'Get the AI agent default config.',
    responses: {
      '200': {
        description:
          'A successful response including the default agent configuration.\nThis response can be one of the following four objects:\n* AI agent for questions\n* AI agent for text generation\n* AI agent for freeform metadata extraction\n* AI agent for structured metadata extraction.\nThe response depends on the agent configuration requested in this endpoint.',
        content: {
          'application/json': { schema: resolver(Schema.toStandardSchemaV1(AiAgentSchema)) },
        },
      },
      '500': {
        description: 'An unexpected server error.',
        content: {
          'application/json': { schema: resolver(Schema.toStandardSchemaV1(ClientErrorSchema)) },
        },
      },
      default: {
        description: 'An unexpected error.',
        content: {
          'application/json': { schema: resolver(Schema.toStandardSchemaV1(ClientErrorSchema)) },
        },
      },
    },
    tags: ['AI'],
  }),
  validator(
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
