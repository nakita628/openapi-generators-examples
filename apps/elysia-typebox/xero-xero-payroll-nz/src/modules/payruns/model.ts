import { t, type UnwrapSchema } from 'elysia'

export const PayrunsModel = {
  getPayRunsQuery: t.Object({
    page: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    status: t.Optional(t.UnionEnum(['Draft', 'Posted'], { default: undefined })),
  }),
  getPayRunsHeaders: t.Object({ 'xero-tenant-id': t.String() }),
  createPayRunHeaders: t.Object({
    'xero-tenant-id': t.String(),
    'idempotency-key': t.Optional(t.String()),
  }),
  getPayRunParams: t.Object({ PayRunID: t.String({ format: 'uuid' }) }),
  getPayRunHeaders: t.Object({ 'xero-tenant-id': t.String() }),
} as const

export type PayrunsModel = {
  [k in keyof typeof PayrunsModel]: UnwrapSchema<(typeof PayrunsModel)[k]>
}
