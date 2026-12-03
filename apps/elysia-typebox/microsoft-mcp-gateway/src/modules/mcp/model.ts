import { t, type UnwrapSchema } from 'elysia'

export const McpModel = {
  postMcpHeaders: t.Object({
    'mcp-protocol-version': t.Literal('2026-07-28'),
    'mcp-method': t.String(),
    'mcp-name': t.Optional(t.String()),
    accept: t.String({ example: 'application/json, text/event-stream' }),
  }),
  postMcpResponse200: t.Object({}),
  postMcpResponse400: t.Object({}),
} as const

export type McpModel = { [k in keyof typeof McpModel]: UnwrapSchema<(typeof McpModel)[k]> }
