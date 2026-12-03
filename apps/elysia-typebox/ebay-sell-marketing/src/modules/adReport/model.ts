import { t, type UnwrapSchema } from 'elysia'

export const AdReportModel = { getReportParams: t.Object({ report_id: t.String() }) } as const

export type AdReportModel = {
  [k in keyof typeof AdReportModel]: UnwrapSchema<(typeof AdReportModel)[k]>
}
