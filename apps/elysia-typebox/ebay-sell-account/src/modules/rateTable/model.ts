import { t, type UnwrapSchema } from 'elysia'

export const RateTableModel = {
  getRateTablesQuery: t.Object({ country_code: t.Optional(t.String()) }),
} as const

export type RateTableModel = {
  [k in keyof typeof RateTableModel]: UnwrapSchema<(typeof RateTableModel)[k]>
}
