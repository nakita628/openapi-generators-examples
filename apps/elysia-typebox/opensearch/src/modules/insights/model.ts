import { t, type UnwrapSchema } from 'elysia'

export const InsightsModel = {
  insightsTopQueries0Query: t.Object({
    type: t.UnionEnum(['cpu', 'latency', 'memory'], { default: undefined }),
    pretty: t.Optional(t.Boolean({ default: false })),
    human: t.Optional(t.Boolean({ default: false })),
    error_trace: t.Optional(t.Boolean({ default: false })),
    source: t.Optional(t.String()),
    filter_path: t.Optional(t.Union([t.String(), t.Array(t.String())])),
  }),
} as const

export type InsightsModel = {
  [k in keyof typeof InsightsModel]: UnwrapSchema<(typeof InsightsModel)[k]>
}
