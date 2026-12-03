import { t, type UnwrapSchema } from 'elysia'

export const MonitoringModel = {
  getMonitoringQuery: t.Object({ period: t.Optional(t.Integer({ maximum: 9007199254740991 })) }),
} as const

export type MonitoringModel = {
  [k in keyof typeof MonitoringModel]: UnwrapSchema<(typeof MonitoringModel)[k]>
}
