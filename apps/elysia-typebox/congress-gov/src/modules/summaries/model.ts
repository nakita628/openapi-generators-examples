import { t, type UnwrapSchema } from 'elysia'

export const SummariesModel = {
  getSummariesQuery: t.Object({
    format: t.Optional(t.UnionEnum(['xml', 'json'], { default: 'xml' })),
    offset: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    limit: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    fromDateTime: t.Optional(t.String()),
    toDateTime: t.Optional(t.String()),
    sort: t.Optional(t.String()),
  }),
  getSummariesByCongressParams: t.Object({
    congress: t.Integer({ format: 'int32', minimum: 1, maximum: 119 }),
  }),
  getSummariesByCongressQuery: t.Object({
    format: t.Optional(t.UnionEnum(['xml', 'json'], { default: 'xml' })),
    offset: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    limit: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    fromDateTime: t.Optional(t.String()),
    toDateTime: t.Optional(t.String()),
    sort: t.Optional(t.String()),
  }),
  getSummariesByCongressAndBillTypeParams: t.Object({
    congress: t.Integer({ format: 'int32', minimum: 1, maximum: 119 }),
    billType: t.UnionEnum(['hr', 's', 'hjres', 'sjres', 'hconres', 'sconres', 'hres', 'sres'], {
      default: undefined,
    }),
  }),
  getSummariesByCongressAndBillTypeQuery: t.Object({
    format: t.Optional(t.UnionEnum(['xml', 'json'], { default: 'xml' })),
    offset: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    limit: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    fromDateTime: t.Optional(t.String()),
    toDateTime: t.Optional(t.String()),
    sort: t.Optional(t.String()),
  }),
} as const

export type SummariesModel = {
  [k in keyof typeof SummariesModel]: UnwrapSchema<(typeof SummariesModel)[k]>
}
