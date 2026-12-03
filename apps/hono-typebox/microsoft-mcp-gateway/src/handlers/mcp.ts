import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { McpRequestSchema } from '../components'

export const mcpHandler = new Hono().post(
  '/mcp',
  tbValidator(
    'header',
    Type.Object({
      'mcp-protocol-version': Type.Literal('2026-07-28'),
      'mcp-method': Type.String(),
      'mcp-name': Type.Optional(Type.String()),
      accept: Type.String({ examples: ['application/json, text/event-stream'] }),
    }),
  ),
  tbValidator('json', McpRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
