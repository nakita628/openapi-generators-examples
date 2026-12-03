import { t, type UnwrapSchema } from 'elysia'

export const ReportsModel = { reports_readParams: t.Object({ report_number: t.String() }) } as const

export type ReportsModel = {
  [k in keyof typeof ReportsModel]: UnwrapSchema<(typeof ReportsModel)[k]>
}
