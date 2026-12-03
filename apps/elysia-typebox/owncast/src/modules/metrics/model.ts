import { t, type UnwrapSchema } from 'elysia'

export const MetricsModel = {
  ReportCmcdQueryQuery: t.Object({ CMCD: t.Optional(t.String()) }),
} as const

export type MetricsModel = {
  [k in keyof typeof MetricsModel]: UnwrapSchema<(typeof MetricsModel)[k]>
}
