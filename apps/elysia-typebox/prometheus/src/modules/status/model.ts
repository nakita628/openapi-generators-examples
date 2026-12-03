import { t, type UnwrapSchema } from 'elysia'

export const StatusModel = {
  statusTsdbQuery: t.Object({
    limit: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  }),
  getStatusSelfMetricsQuery: t.Object({ metric_name_pattern: t.Optional(t.String()) }),
} as const

export type StatusModel = { [k in keyof typeof StatusModel]: UnwrapSchema<(typeof StatusModel)[k]> }
