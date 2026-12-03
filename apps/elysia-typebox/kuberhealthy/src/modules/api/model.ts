import { t, type UnwrapSchema } from 'elysia'
import { EventSummarySchema } from '../../components/schemas'

export const ApiModel = {
  getApiEventsQuery: t.Object({ namespace: t.String(), healthcheck: t.String() }),
  getApiEventsResponse200: t.Array(EventSummarySchema),
  getApiLogsQuery: t.Object({
    namespace: t.String(),
    healthcheck: t.String(),
    pod: t.String(),
    format: t.Literal('text'),
  }),
  getApiLogsStreamQuery: t.Object({
    namespace: t.String(),
    healthcheck: t.String(),
    pod: t.String(),
  }),
  postApiRunQuery: t.Object({ namespace: t.String(), healthcheck: t.String() }),
} as const

export type ApiModel = { [k in keyof typeof ApiModel]: UnwrapSchema<(typeof ApiModel)[k]> }
