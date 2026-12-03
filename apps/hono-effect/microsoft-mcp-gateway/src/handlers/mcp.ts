import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { McpRequestSchema } from '../components'

export const mcpHandler = new Hono().post(
  '/mcp',
  sValidator(
    'header',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        'mcp-protocol-version': Schema.Literal('2026-07-28'),
        'mcp-method': Schema.String,
        'mcp-name': Schema.optionalKey(Schema.String),
        accept: Schema.String.annotate({
          jsonSchemaExamples: ['application/json, text/event-stream'],
        }),
      }),
    ),
  ),
  sValidator('json', Schema.toStandardSchemaV1(McpRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
