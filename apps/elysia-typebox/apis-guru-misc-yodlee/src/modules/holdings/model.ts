import { t, type UnwrapSchema } from 'elysia'

export const HoldingsModel = {
  getHoldingsQuery: t.Object({
    accountId: t.Optional(t.String()),
    'assetClassification.classificationType': t.Optional(t.String()),
    classificationValue: t.Optional(t.String()),
    include: t.Optional(t.String()),
    providerAccountId: t.Optional(t.String()),
  }),
  getSecuritiesQuery: t.Object({ holdingId: t.Optional(t.String()) }),
} as const

export type HoldingsModel = {
  [k in keyof typeof HoldingsModel]: UnwrapSchema<(typeof HoldingsModel)[k]>
}
