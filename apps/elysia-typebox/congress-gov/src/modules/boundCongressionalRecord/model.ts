import { t, type UnwrapSchema } from 'elysia'

export const BoundCongressionalRecordModel = {
  getBoundCongressionalRecordsQuery: t.Object({
    format: t.Optional(t.UnionEnum(['xml', 'json'], { default: 'xml' })),
    offset: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    limit: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
  getBoundCongressionalRecordsByYearParams: t.Object({
    year: t.Integer({ maximum: 9007199254740991 }),
  }),
  getBoundCongressionalRecordsByYearQuery: t.Object({
    format: t.Optional(t.UnionEnum(['xml', 'json'], { default: 'xml' })),
    offset: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    limit: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
  getBoundCongressionalRecordsByYearAndMonthParams: t.Object({
    year: t.Integer({ maximum: 9007199254740991 }),
    month: t.Integer({ maximum: 9007199254740991 }),
  }),
  getBoundCongressionalRecordsByYearAndMonthQuery: t.Object({
    format: t.Optional(t.UnionEnum(['xml', 'json'], { default: 'xml' })),
    offset: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    limit: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
  getBoundCongressionalRecordsByYearMonthAndDayParams: t.Object({
    year: t.Integer({ maximum: 9007199254740991 }),
    month: t.Integer({ maximum: 9007199254740991 }),
    day: t.Integer({ maximum: 9007199254740991 }),
  }),
  getBoundCongressionalRecordsByYearMonthAndDayQuery: t.Object({
    format: t.Optional(t.UnionEnum(['xml', 'json'], { default: 'xml' })),
    offset: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    limit: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
} as const

export type BoundCongressionalRecordModel = {
  [k in keyof typeof BoundCongressionalRecordModel]: UnwrapSchema<
    (typeof BoundCongressionalRecordModel)[k]
  >
}
