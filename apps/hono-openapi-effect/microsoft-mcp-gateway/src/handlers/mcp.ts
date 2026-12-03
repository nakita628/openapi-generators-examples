import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  McpRequestSchema,
  McpResponseResponse,
  McpBadRequestResponse,
  McpMethodNotAllowedResponse,
} from '../components'

export const mcpHandler = new Hono().post(
  '/mcp',
  describeRoute({
    summary: 'Send a stateless MCP request to the tool gateway',
    description:
      'Requires MCP 2026-07-28. Every request is independently authorized; no initialize handshake or transport session is supported. Caller-filtered tool catalogs are private. Annotated tool parameters require matching Mcp-Param-* headers. GET and DELETE are not supported.',
    responses: {
      '200': McpResponseResponse,
      '400': McpBadRequestResponse,
      '401': { description: 'Authentication required' },
      '403': { description: 'Access denied or supplied Origin not allowed' },
      '404': { description: 'Unknown MCP method; backend JSON-RPC error is preserved' },
      '405': McpMethodNotAllowedResponse,
      '503': { description: 'No ready tool gateway instances' },
    },
  }),
  validator(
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
  validator('json', Schema.toStandardSchemaV1(McpRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
