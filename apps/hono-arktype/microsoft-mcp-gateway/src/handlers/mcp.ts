import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { McpRequestSchema } from '../components'

export const mcpHandler = new Hono().post(
  '/mcp',
  sValidator(
    'header',
    type({
      'mcp-protocol-version': "'2026-07-28'",
      'mcp-method': 'string',
      'mcp-name?': 'string',
      accept: 'string',
    }),
  ),
  sValidator('json', McpRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
