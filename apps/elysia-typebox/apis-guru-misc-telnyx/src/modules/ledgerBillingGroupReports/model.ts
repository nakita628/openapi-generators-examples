import { t, type UnwrapSchema } from 'elysia'
import { LedgerBillingGroupReportSchema } from '../../components/schemas'

export const LedgerBillingGroupReportsModel = {
  createLedgerBillingGroupReportResponse200: t.Object({
    data: t.Optional(LedgerBillingGroupReportSchema),
  }),
  retrieveLedgerBillingGroupReportParams: t.Object({ id: t.String({ format: 'uuid' }) }),
  retrieveLedgerBillingGroupReportResponse200: t.Object({
    data: t.Optional(LedgerBillingGroupReportSchema),
  }),
} as const

export type LedgerBillingGroupReportsModel = {
  [k in keyof typeof LedgerBillingGroupReportsModel]: UnwrapSchema<
    (typeof LedgerBillingGroupReportsModel)[k]
  >
}
