import { t, type UnwrapSchema } from 'elysia'

export const BillModel = {
  getBillsQuery: t.Object({
    format: t.Optional(t.UnionEnum(['xml', 'json'], { default: 'xml' })),
    offset: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    limit: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    fromDateTime: t.Optional(t.String()),
    toDateTime: t.Optional(t.String()),
  }),
  getBillsByCongressParams: t.Object({
    congress: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  getBillsByCongressQuery: t.Object({
    format: t.Optional(t.UnionEnum(['xml', 'json'], { default: 'xml' })),
    offset: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    limit: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    fromDateTime: t.Optional(t.String()),
    toDateTime: t.Optional(t.String()),
  }),
  getBillsByCongressAndBillTypeParams: t.Object({
    congress: t.Integer({ format: 'int32', minimum: 1, maximum: 119 }),
    billType: t.UnionEnum(['hr', 's', 'hjres', 'sjres', 'hconres', 'sconres', 'hres', 'sres'], {
      default: undefined,
    }),
  }),
  getBillsByCongressAndBillTypeQuery: t.Object({
    format: t.Optional(t.UnionEnum(['xml', 'json'], { default: 'xml' })),
    offset: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    limit: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    fromDateTime: t.Optional(t.String()),
    toDateTime: t.Optional(t.String()),
  }),
  getBillParams: t.Object({
    congress: t.Integer({ format: 'int32', minimum: 1, maximum: 119 }),
    billType: t.UnionEnum(['hr', 's', 'hjres', 'sjres', 'hconres', 'sconres', 'hres', 'sres'], {
      default: undefined,
    }),
    billNumber: t.Integer({ minimum: 1, maximum: 9007199254740991 }),
  }),
  getBillQuery: t.Object({
    format: t.Optional(t.UnionEnum(['xml', 'json'], { default: 'xml' })),
    offset: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    limit: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    fromDateTime: t.Optional(t.String()),
    toDateTime: t.Optional(t.String()),
  }),
  getBillActionsParams: t.Object({
    congress: t.Integer({ format: 'int32', minimum: 1, maximum: 119 }),
    billType: t.UnionEnum(['hr', 's', 'hjres', 'sjres', 'hconres', 'sconres', 'hres', 'sres'], {
      default: undefined,
    }),
    billNumber: t.Integer({ minimum: 1, maximum: 9007199254740991 }),
  }),
  getBillActionsQuery: t.Object({
    format: t.Optional(t.UnionEnum(['xml', 'json'], { default: 'xml' })),
    offset: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    limit: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    fromDateTime: t.Optional(t.String()),
    toDateTime: t.Optional(t.String()),
  }),
  getBillAmendmentsParams: t.Object({
    congress: t.Integer({ format: 'int32', minimum: 1, maximum: 119 }),
    billType: t.UnionEnum(['hr', 's', 'hjres', 'sjres', 'hconres', 'sconres', 'hres', 'sres'], {
      default: undefined,
    }),
    billNumber: t.Integer({ minimum: 1, maximum: 9007199254740991 }),
  }),
  getBillAmendmentsQuery: t.Object({
    format: t.Optional(t.UnionEnum(['xml', 'json'], { default: 'xml' })),
    offset: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    limit: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    fromDateTime: t.Optional(t.String()),
    toDateTime: t.Optional(t.String()),
  }),
  getBillCommitteesParams: t.Object({
    congress: t.Integer({ format: 'int32', minimum: 1, maximum: 119 }),
    billType: t.UnionEnum(['hr', 's', 'hjres', 'sjres', 'hconres', 'sconres', 'hres', 'sres'], {
      default: undefined,
    }),
    billNumber: t.Integer({ minimum: 1, maximum: 9007199254740991 }),
  }),
  getBillCommitteesQuery: t.Object({
    format: t.Optional(t.UnionEnum(['xml', 'json'], { default: 'xml' })),
    offset: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    limit: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
  getBillCosponsorsParams: t.Object({
    congress: t.Integer({ format: 'int32', minimum: 1, maximum: 119 }),
    billType: t.UnionEnum(['hr', 's', 'hjres', 'sjres', 'hconres', 'sconres', 'hres', 'sres'], {
      default: undefined,
    }),
    billNumber: t.Integer({ minimum: 1, maximum: 9007199254740991 }),
  }),
  getBillCosponsorsQuery: t.Object({
    format: t.Optional(t.UnionEnum(['xml', 'json'], { default: 'xml' })),
    offset: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    limit: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    fromDateTime: t.Optional(t.String()),
    toDateTime: t.Optional(t.String()),
    sort: t.Optional(t.String()),
  }),
  getBillRelatedBillsParams: t.Object({
    congress: t.Integer({ format: 'int32', minimum: 1, maximum: 119 }),
    billType: t.UnionEnum(['hr', 's', 'hjres', 'sjres', 'hconres', 'sconres', 'hres', 'sres'], {
      default: undefined,
    }),
    billNumber: t.Integer({ minimum: 1, maximum: 9007199254740991 }),
  }),
  getBillRelatedBillsQuery: t.Object({
    format: t.Optional(t.UnionEnum(['xml', 'json'], { default: 'xml' })),
    offset: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    limit: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
  getBillSubjectsParams: t.Object({
    congress: t.Integer({ format: 'int32', minimum: 1, maximum: 119 }),
    billType: t.UnionEnum(['hr', 's', 'hjres', 'sjres', 'hconres', 'sconres', 'hres', 'sres'], {
      default: undefined,
    }),
    billNumber: t.Integer({ minimum: 1, maximum: 9007199254740991 }),
  }),
  getBillSubjectsQuery: t.Object({
    format: t.Optional(t.UnionEnum(['xml', 'json'], { default: 'xml' })),
    offset: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    limit: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    fromDateTime: t.Optional(t.String()),
    toDateTime: t.Optional(t.String()),
  }),
  getBillSummariesParams: t.Object({
    congress: t.Integer({ format: 'int32', minimum: 1, maximum: 119 }),
    billType: t.UnionEnum(['hr', 's', 'hjres', 'sjres', 'hconres', 'sconres', 'hres', 'sres'], {
      default: undefined,
    }),
    billNumber: t.Integer({ minimum: 1, maximum: 9007199254740991 }),
  }),
  getBillSummariesQuery: t.Object({
    format: t.Optional(t.UnionEnum(['xml', 'json'], { default: 'xml' })),
    offset: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    limit: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
  getBillTextsParams: t.Object({
    congress: t.Integer({ format: 'int32', minimum: 1, maximum: 119 }),
    billType: t.UnionEnum(['hr', 's', 'hjres', 'sjres', 'hconres', 'sconres', 'hres', 'sres'], {
      default: undefined,
    }),
    billNumber: t.Integer({ minimum: 1, maximum: 9007199254740991 }),
  }),
  getBillTextsQuery: t.Object({
    format: t.Optional(t.UnionEnum(['xml', 'json'], { default: 'xml' })),
    offset: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    limit: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
  getBillTitlesParams: t.Object({
    congress: t.Integer({ format: 'int32', minimum: 1, maximum: 119 }),
    billType: t.UnionEnum(['hr', 's', 'hjres', 'sjres', 'hconres', 'sconres', 'hres', 'sres'], {
      default: undefined,
    }),
    billNumber: t.Integer({ minimum: 1, maximum: 9007199254740991 }),
  }),
  getBillTitlesQuery: t.Object({
    format: t.Optional(t.UnionEnum(['xml', 'json'], { default: 'xml' })),
    offset: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    limit: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    fromDateTime: t.Optional(t.String()),
    toDateTime: t.Optional(t.String()),
  }),
} as const

export type BillModel = { [k in keyof typeof BillModel]: UnwrapSchema<(typeof BillModel)[k]> }
