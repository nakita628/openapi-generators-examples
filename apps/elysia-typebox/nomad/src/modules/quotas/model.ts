import { t, type UnwrapSchema } from 'elysia'

export const QuotasModel = {
  GetQuotasQuery: t.Object({
    region: t.Optional(t.String()),
    namespace: t.Optional(t.String()),
    wait: t.Optional(t.String()),
    stale: t.Optional(t.String()),
    prefix: t.Optional(t.String()),
    per_page: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    next_token: t.Optional(t.String()),
  }),
  GetQuotasHeaders: t.Object({
    index: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    'x-nomad-token': t.Optional(t.String()),
  }),
  GetQuotasResponse200: t.Array(t.Unknown()),
} as const

export type QuotasModel = { [k in keyof typeof QuotasModel]: UnwrapSchema<(typeof QuotasModel)[k]> }
