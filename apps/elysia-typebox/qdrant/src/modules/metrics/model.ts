import { t, type UnwrapSchema } from 'elysia'

export const MetricsModel = {
  metricsQuery: t.Object({
    anonymize: t.Optional(t.Boolean()),
    per_collection: t.Optional(t.Boolean()),
    timeout: t.Optional(t.Integer({ minimum: 1, maximum: 9007199254740991, default: 60 })),
  }),
} as const

export type MetricsModel = {
  [k in keyof typeof MetricsModel]: UnwrapSchema<(typeof MetricsModel)[k]>
}
