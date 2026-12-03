import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { McpRequestSchema } from '../components'

export const mcpHandler = new Hono().post(
  '/mcp',
  sValidator(
    'header',
    z.object({
      'mcp-protocol-version': z.literal('2026-07-28'),
      'mcp-method': z.string(),
      'mcp-name': z.string().exactOptional(),
      accept: z.string().meta({ examples: ['application/json, text/event-stream'] }),
    }),
  ),
  sValidator('json', McpRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
