import { t, type UnwrapSchema } from 'elysia'

export const CommitteeReportModel = {
  getCommitteeReportsQuery: t.Object({
    format: t.Optional(t.UnionEnum(['xml', 'json'], { default: 'xml' })),
    conference: t.Optional(t.Boolean({ example: true })),
    offset: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    limit: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    fromDateTime: t.Optional(t.String()),
    toDateTime: t.Optional(t.String()),
  }),
  getCommitteeReportByCongressParams: t.Object({
    congress: t.Integer({ format: 'int32', minimum: 1, maximum: 119 }),
  }),
  getCommitteeReportByCongressQuery: t.Object({
    format: t.Optional(t.UnionEnum(['xml', 'json'], { default: 'xml' })),
    conference: t.Optional(t.Boolean({ example: true })),
    offset: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    limit: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    fromDateTime: t.Optional(t.String()),
    toDateTime: t.Optional(t.String()),
  }),
  getCommitteeReportsByCongressAndTypeParams: t.Object({
    congress: t.Integer({ format: 'int32', minimum: 1, maximum: 119 }),
    reportType: t.UnionEnum(['hrpt', 'srpt', 'erpt'], { default: undefined }),
  }),
  getCommitteeReportsByCongressAndTypeQuery: t.Object({
    format: t.Optional(t.UnionEnum(['xml', 'json'], { default: 'xml' })),
    conference: t.Optional(t.Boolean({ example: true })),
    offset: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    limit: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    fromDateTime: t.Optional(t.String()),
    toDateTime: t.Optional(t.String()),
  }),
  getCommitteeReportByCongressTypeAndNumberParams: t.Object({
    congress: t.Integer({ format: 'int32', minimum: 1, maximum: 119 }),
    reportType: t.UnionEnum(['hrpt', 'srpt', 'erpt'], { default: undefined }),
    reportNumber: t.Integer({ maximum: 9007199254740991 }),
  }),
  getCommitteeReportByCongressTypeAndNumberQuery: t.Object({
    format: t.Optional(t.UnionEnum(['xml', 'json'], { default: 'xml' })),
  }),
  getCommitteeReportTextParams: t.Object({
    congress: t.Integer({ format: 'int32', minimum: 1, maximum: 119 }),
    reportType: t.UnionEnum(['hrpt', 'srpt', 'erpt'], { default: undefined }),
    reportNumber: t.Integer({ maximum: 9007199254740991 }),
  }),
  getCommitteeReportTextQuery: t.Object({
    format: t.Optional(t.UnionEnum(['xml', 'json'], { default: 'xml' })),
    offset: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    limit: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
} as const

export type CommitteeReportModel = {
  [k in keyof typeof CommitteeReportModel]: UnwrapSchema<(typeof CommitteeReportModel)[k]>
}
