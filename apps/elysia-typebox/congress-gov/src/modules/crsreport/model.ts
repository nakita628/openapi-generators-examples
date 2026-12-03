import { t, type UnwrapSchema } from 'elysia'

export const CrsreportModel = {
  getCRSReportsQuery: t.Object({
    format: t.Optional(t.UnionEnum(['xml', 'json'], { default: 'xml' })),
    offset: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    limit: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    fromDateTime: t.Optional(t.String()),
    toDateTime: t.Optional(t.String()),
  }),
  getCRSReportByNumberParams: t.Object({ reportNumber: t.String() }),
  getCRSReportByNumberQuery: t.Object({
    format: t.Optional(t.UnionEnum(['xml', 'json'], { default: 'xml' })),
  }),
} as const

export type CrsreportModel = {
  [k in keyof typeof CrsreportModel]: UnwrapSchema<(typeof CrsreportModel)[k]>
}
