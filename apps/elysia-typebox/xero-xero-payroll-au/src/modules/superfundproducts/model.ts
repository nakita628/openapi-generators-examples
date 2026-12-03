import { t, type UnwrapSchema } from 'elysia'

export const SuperfundproductsModel = {
  getSuperfundProductsQuery: t.Object({ ABN: t.Optional(t.String()), USI: t.Optional(t.String()) }),
  getSuperfundProductsHeaders: t.Object({ 'xero-tenant-id': t.String() }),
} as const

export type SuperfundproductsModel = {
  [k in keyof typeof SuperfundproductsModel]: UnwrapSchema<(typeof SuperfundproductsModel)[k]>
}
