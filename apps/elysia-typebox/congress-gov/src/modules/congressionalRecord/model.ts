import { t, type UnwrapSchema } from 'elysia'

export const CongressionalRecordModel = {
  getCongressionalRecordsQuery: t.Object({
    format: t.Optional(t.UnionEnum(['xml', 'json'], { default: 'xml' })),
    offset: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    limit: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    y: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    m: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    d: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
} as const

export type CongressionalRecordModel = {
  [k in keyof typeof CongressionalRecordModel]: UnwrapSchema<(typeof CongressionalRecordModel)[k]>
}
