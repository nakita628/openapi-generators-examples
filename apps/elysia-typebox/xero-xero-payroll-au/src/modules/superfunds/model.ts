import { t, type UnwrapSchema } from 'elysia'
import { SuperFundSchema } from '../../components/schemas'

export const SuperfundsModel = {
  getSuperfundsQuery: t.Object({
    where: t.Optional(t.String()),
    order: t.Optional(t.String()),
    page: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
  getSuperfundsHeaders: t.Object({
    'xero-tenant-id': t.String(),
    'if-modified-since': t.Optional(t.Date()),
  }),
  createSuperfundHeaders: t.Object({
    'xero-tenant-id': t.String(),
    'idempotency-key': t.Optional(t.String()),
  }),
  createSuperfundBody: t.Array(SuperFundSchema),
  getSuperfundParams: t.Object({
    SuperFundID: t.String({ format: 'uuid', example: '4ff1e5cc-9835-40d5-bb18-09fdb118db9c' }),
  }),
  getSuperfundHeaders: t.Object({ 'xero-tenant-id': t.String() }),
  updateSuperfundParams: t.Object({
    SuperFundID: t.String({ format: 'uuid', example: '4ff1e5cc-9835-40d5-bb18-09fdb118db9c' }),
  }),
  updateSuperfundHeaders: t.Object({
    'xero-tenant-id': t.String(),
    'idempotency-key': t.Optional(t.String()),
  }),
  updateSuperfundBody: t.Array(SuperFundSchema),
} as const

export type SuperfundsModel = {
  [k in keyof typeof SuperfundsModel]: UnwrapSchema<(typeof SuperfundsModel)[k]>
}
