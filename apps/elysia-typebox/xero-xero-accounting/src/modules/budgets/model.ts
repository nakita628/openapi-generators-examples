import { t, type UnwrapSchema } from 'elysia'

export const BudgetsModel = {
  getBudgetsQuery: t.Object({
    IDs: t.Optional(t.String()),
    DateTo: t.Optional(t.Date()),
    DateFrom: t.Optional(t.Date()),
  }),
  getBudgetsHeaders: t.Object({ 'xero-tenant-id': t.String() }),
  getBudgetParams: t.Object({ BudgetID: t.String({ format: 'uuid' }) }),
  getBudgetQuery: t.Object({ DateTo: t.Optional(t.Date()), DateFrom: t.Optional(t.Date()) }),
  getBudgetHeaders: t.Object({ 'xero-tenant-id': t.String() }),
} as const

export type BudgetsModel = {
  [k in keyof typeof BudgetsModel]: UnwrapSchema<(typeof BudgetsModel)[k]>
}
