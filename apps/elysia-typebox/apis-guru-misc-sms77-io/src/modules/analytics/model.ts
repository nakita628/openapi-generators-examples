import { t, type UnwrapSchema } from 'elysia'

export const AnalyticsModel = {
  AnalyticsQuery: t.Object({
    start: t.Optional(t.String()),
    end: t.Optional(t.String()),
    label: t.Optional(t.String()),
    subaccounts: t.Optional(t.String()),
    group_by: t.Optional(
      t.UnionEnum(['date', 'label', 'subaccount', 'country'], { default: undefined }),
    ),
  }),
  AnalyticsResponse200: t.Object({
    date: t.Optional(t.String()),
    direct: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    economy: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    hlr: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    inbound: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    mnp: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    usage_eur: t.Optional(t.Number({ format: 'float' })),
    voice: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
} as const

export type AnalyticsModel = {
  [k in keyof typeof AnalyticsModel]: UnwrapSchema<(typeof AnalyticsModel)[k]>
}
