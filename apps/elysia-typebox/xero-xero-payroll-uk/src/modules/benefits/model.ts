import { t, type UnwrapSchema } from 'elysia'

export const BenefitsModel = {
  getBenefitsQuery: t.Object({ page: t.Optional(t.Integer({ maximum: 9007199254740991 })) }),
  getBenefitsHeaders: t.Object({ 'xero-tenant-id': t.String() }),
  createBenefitHeaders: t.Object({
    'xero-tenant-id': t.String(),
    'idempotency-key': t.Optional(t.String()),
  }),
  getBenefitParams: t.Object({ id: t.String({ format: 'uuid' }) }),
  getBenefitHeaders: t.Object({ 'xero-tenant-id': t.String() }),
} as const

export type BenefitsModel = {
  [k in keyof typeof BenefitsModel]: UnwrapSchema<(typeof BenefitsModel)[k]>
}
