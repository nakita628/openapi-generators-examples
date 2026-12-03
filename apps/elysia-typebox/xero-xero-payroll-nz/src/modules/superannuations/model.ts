import { t, type UnwrapSchema } from 'elysia'

export const SuperannuationsModel = {
  getSuperannuationsQuery: t.Object({ page: t.Optional(t.Integer({ maximum: 9007199254740991 })) }),
  getSuperannuationsHeaders: t.Object({ 'xero-tenant-id': t.String() }),
  createSuperannuationHeaders: t.Object({
    'xero-tenant-id': t.String(),
    'idempotency-key': t.Optional(t.String()),
  }),
  getSuperannuationParams: t.Object({ SuperannuationID: t.String({ format: 'uuid' }) }),
  getSuperannuationHeaders: t.Object({ 'xero-tenant-id': t.String() }),
} as const

export type SuperannuationsModel = {
  [k in keyof typeof SuperannuationsModel]: UnwrapSchema<(typeof SuperannuationsModel)[k]>
}
