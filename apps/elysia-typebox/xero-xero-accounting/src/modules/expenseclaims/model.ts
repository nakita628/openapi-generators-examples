import { t, type UnwrapSchema } from 'elysia'

export const ExpenseclaimsModel = {
  getExpenseClaimsQuery: t.Object({ where: t.Optional(t.String()), order: t.Optional(t.String()) }),
  getExpenseClaimsHeaders: t.Object({
    'xero-tenant-id': t.String(),
    'if-modified-since': t.Optional(t.Date()),
  }),
  createExpenseClaimsHeaders: t.Object({
    'xero-tenant-id': t.String(),
    'idempotency-key': t.Optional(t.String()),
  }),
  getExpenseClaimParams: t.Object({ ExpenseClaimID: t.String({ format: 'uuid' }) }),
  getExpenseClaimHeaders: t.Object({ 'xero-tenant-id': t.String() }),
  updateExpenseClaimParams: t.Object({ ExpenseClaimID: t.String({ format: 'uuid' }) }),
  updateExpenseClaimHeaders: t.Object({
    'xero-tenant-id': t.String(),
    'idempotency-key': t.Optional(t.String()),
  }),
  getExpenseClaimHistoryParams: t.Object({ ExpenseClaimID: t.String({ format: 'uuid' }) }),
  getExpenseClaimHistoryHeaders: t.Object({ 'xero-tenant-id': t.String() }),
  createExpenseClaimHistoryParams: t.Object({ ExpenseClaimID: t.String({ format: 'uuid' }) }),
  createExpenseClaimHistoryHeaders: t.Object({
    'xero-tenant-id': t.String(),
    'idempotency-key': t.Optional(t.String()),
  }),
} as const

export type ExpenseclaimsModel = {
  [k in keyof typeof ExpenseclaimsModel]: UnwrapSchema<(typeof ExpenseclaimsModel)[k]>
}
