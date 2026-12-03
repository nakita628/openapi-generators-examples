import { t } from 'elysia'

export const McpProtocolVersionParamsSchema = t.Literal('2026-07-28')

export const McpMethodParamsSchema = t.String()

export const McpNameParamsSchema = t.String()

export const McpAcceptParamsSchema = t.String({ example: 'application/json, text/event-stream' })
