import { t, type UnwrapSchema } from 'elysia'
import { DateFilterSchema } from '../../components/schemas'

export const QrCodeAnalyticsModel = {
  qr_codes_listQuery: t.Object({
    limit: t.Optional(t.Integer({ minimum: 1, maximum: 100, example: 10, default: 10 })),
    offset: t.Optional(t.Integer({ maximum: 9007199254740991, default: 0 })),
    include: t.Optional(t.Array(t.String())),
    date_created: t.Optional(DateFilterSchema),
    scanned: t.Optional(t.Boolean()),
    resource_ids: t.Optional(t.Array(t.Unknown(), { maxItems: 100, default: [] })),
  }),
} as const

export type QrCodeAnalyticsModel = {
  [k in keyof typeof QrCodeAnalyticsModel]: UnwrapSchema<(typeof QrCodeAnalyticsModel)[k]>
}
