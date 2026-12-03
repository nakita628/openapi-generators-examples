import { Elysia, t } from 'elysia'
import { McpRequestSchema } from '../../components/schemas'
import { McpModel } from './model'

export const mcp = new Elysia()
  .model({ McpRequest: McpRequestSchema })
  .post('/mcp', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: McpModel.postMcpHeaders,
    body: 'McpRequest',
    response: {
      200: McpModel.postMcpResponse200,
      400: McpModel.postMcpResponse400,
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      405: t.Void(),
      503: t.Void(),
    },
    detail: {
      tags: [],
      summary: 'Send a stateless MCP request to the tool gateway',
      description:
        'Requires MCP 2026-07-28. Every request is independently authorized; no initialize handshake or transport session is supported. Caller-filtered tool catalogs are private. Annotated tool parameters require matching Mcp-Param-* headers. GET and DELETE are not supported.',
      operationId: 'postMcp',
    },
  })
