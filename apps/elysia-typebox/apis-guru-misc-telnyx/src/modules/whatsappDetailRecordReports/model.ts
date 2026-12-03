import { t, type UnwrapSchema } from 'elysia'

export const WhatsappDetailRecordReportsModel = {
  getRequestsQuery: t.Object({
    'page[number]': t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: 1 }),
    ),
    'page[size]': t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: 20 }),
    ),
  }),
  getRequestParams: t.Object({ id: t.String({ format: 'uuid' }) }),
  deleteRequestParams: t.Object({ id: t.String({ format: 'uuid' }) }),
} as const

export type WhatsappDetailRecordReportsModel = {
  [k in keyof typeof WhatsappDetailRecordReportsModel]: UnwrapSchema<
    (typeof WhatsappDetailRecordReportsModel)[k]
  >
}
