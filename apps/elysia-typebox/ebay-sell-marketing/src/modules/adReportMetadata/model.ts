import { t, type UnwrapSchema } from 'elysia'

export const AdReportMetadataModel = {
  getReportMetadataForReportTypeParams: t.Object({ report_type: t.String() }),
} as const

export type AdReportMetadataModel = {
  [k in keyof typeof AdReportMetadataModel]: UnwrapSchema<(typeof AdReportMetadataModel)[k]>
}
