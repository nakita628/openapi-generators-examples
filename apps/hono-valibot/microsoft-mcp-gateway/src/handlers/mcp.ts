import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { McpRequestSchema } from '../components'

export const mcpHandler = new Hono().post(
  '/mcp',
  sValidator(
    'header',
    v.object({
      'mcp-protocol-version': v.literal('2026-07-28'),
      'mcp-method': v.string(),
      'mcp-name': v.optional(v.string()),
      accept: v.pipe(v.string(), v.metadata({ examples: ['application/json, text/event-stream'] })),
    }),
  ),
  sValidator('json', McpRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
