import { t, type UnwrapSchema } from 'elysia'
import { PayslipLinesSchema } from '../../components/schemas'

export const PayslipModel = {
  getPayslipParams: t.Object({
    PayslipID: t.String({ format: 'uuid', example: '4ff1e5cc-9835-40d5-bb18-09fdb118db9c' }),
  }),
  getPayslipHeaders: t.Object({ 'xero-tenant-id': t.String() }),
  updatePayslipParams: t.Object({
    PayslipID: t.String({ format: 'uuid', example: '4ff1e5cc-9835-40d5-bb18-09fdb118db9c' }),
  }),
  updatePayslipHeaders: t.Object({
    'xero-tenant-id': t.String(),
    'idempotency-key': t.Optional(t.String()),
  }),
  updatePayslipBody: t.Array(PayslipLinesSchema),
} as const

export type PayslipModel = {
  [k in keyof typeof PayslipModel]: UnwrapSchema<(typeof PayslipModel)[k]>
}
