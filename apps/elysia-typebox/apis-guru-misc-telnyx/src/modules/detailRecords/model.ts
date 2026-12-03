import { t, type UnwrapSchema } from 'elysia'

export const DetailRecordsModel = {
  DetailRecordsSearchQuery: t.Object({
    'filter[record_type]': t.String(),
    'filter[date_range]': t.Optional(t.String()),
    filter: t.Optional(t.ObjectString({})),
    'page[number]': t.Optional(
      t.Integer({ format: 'int32', minimum: 1, maximum: 2147483647, default: 1 }),
    ),
    'page[size]': t.Optional(t.Integer({ format: 'int32', minimum: 1, maximum: 50, default: 20 })),
    sort: t.Optional(t.Array(t.String())),
  }),
} as const

export type DetailRecordsModel = {
  [k in keyof typeof DetailRecordsModel]: UnwrapSchema<(typeof DetailRecordsModel)[k]>
}
