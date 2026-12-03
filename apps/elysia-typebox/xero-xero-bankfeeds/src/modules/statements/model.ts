import { t, type UnwrapSchema } from 'elysia'

export const StatementsModel = {
  getStatementsQuery: t.Object({
    page: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    pageSize: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  }),
  getStatementsHeaders: t.Object({
    'xero-tenant-id': t.String(),
    'xero-application-id': t.Optional(
      t.String({ default: '00000000-0000-0000-0000-0000000010000' }),
    ),
    'xero-user-id': t.Optional(t.String({ default: '00000000-0000-0000-0000-0000030000000' })),
  }),
  createStatementsHeaders: t.Object({
    'xero-tenant-id': t.String(),
    'idempotency-key': t.Optional(t.String()),
  }),
  getStatementParams: t.Object({ statementId: t.String({ format: 'uuid' }) }),
  getStatementHeaders: t.Object({ 'xero-tenant-id': t.String() }),
} as const

export type StatementsModel = {
  [k in keyof typeof StatementsModel]: UnwrapSchema<(typeof StatementsModel)[k]>
}
