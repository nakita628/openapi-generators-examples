import { t, type UnwrapSchema } from 'elysia'
import { CashValidationResponseSchema } from '../../components/schemas'

export const CashvalidationModel = {
  getCashValidationQuery: t.Object({
    balanceDate: t.Optional(t.String()),
    asAtSystemDate: t.Optional(t.String()),
    beginDate: t.Optional(t.String()),
  }),
  getCashValidationHeaders: t.Object({ 'xero-tenant-id': t.String() }),
  getCashValidationResponse200: t.Array(CashValidationResponseSchema),
} as const

export type CashvalidationModel = {
  [k in keyof typeof CashvalidationModel]: UnwrapSchema<(typeof CashvalidationModel)[k]>
}
