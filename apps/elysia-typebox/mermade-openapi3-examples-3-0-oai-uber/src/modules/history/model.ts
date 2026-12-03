import { t, type UnwrapSchema } from 'elysia'

export const HistoryModel = {
  getHistoryQuery: t.Object({
    offset: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    limit: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  }),
} as const

export type HistoryModel = {
  [k in keyof typeof HistoryModel]: UnwrapSchema<(typeof HistoryModel)[k]>
}
