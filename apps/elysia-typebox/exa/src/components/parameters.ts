import { t } from 'elysia'

export const AcceptHeaderParamsSchema = t.UnionEnum(['application/json', 'text/event-stream'], {
  description: 'Set to `text/event-stream` to receive server-sent events.',
  default: undefined,
})

export const ExaBetaHeaderParamsSchema = t.String({
  description: 'Comma-separated beta feature tokens for opting into experimental features.',
})

export const LastEventIdParamsSchema = t.String({
  description: 'For SSE replay, return only events after this event ID.',
})

export const BatchesBetaHeaderParamsSchema = t.Literal('batches-2026-06-06', {
  description: 'Required beta token for the Batch API.',
})
