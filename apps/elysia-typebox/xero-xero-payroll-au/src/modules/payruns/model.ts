import { t, type UnwrapSchema } from 'elysia'
import { PayRunSchema } from '../../components/schemas'

export const PayrunsModel = {
  getPayRunsQuery: t.Object({
    where: t.Optional(t.String()),
    order: t.Optional(t.String()),
    page: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
  getPayRunsHeaders: t.Object({
    'xero-tenant-id': t.String(),
    'if-modified-since': t.Optional(t.Date()),
  }),
  createPayRunHeaders: t.Object({
    'xero-tenant-id': t.String(),
    'idempotency-key': t.Optional(t.String()),
  }),
  createPayRunBody: t.Array(PayRunSchema),
  getPayRunParams: t.Object({
    PayRunID: t.String({ format: 'uuid', example: '4ff1e5cc-9835-40d5-bb18-09fdb118db9c' }),
  }),
  getPayRunHeaders: t.Object({ 'xero-tenant-id': t.String() }),
  updatePayRunParams: t.Object({
    PayRunID: t.String({ format: 'uuid', example: '4ff1e5cc-9835-40d5-bb18-09fdb118db9c' }),
  }),
  updatePayRunHeaders: t.Object({
    'xero-tenant-id': t.String(),
    'idempotency-key': t.Optional(t.String()),
  }),
  updatePayRunBody: t.Array(PayRunSchema, { example: '[ { "PayRunStatus": "POSTED" } ]' }),
} as const

export type PayrunsModel = {
  [k in keyof typeof PayrunsModel]: UnwrapSchema<(typeof PayrunsModel)[k]>
}
