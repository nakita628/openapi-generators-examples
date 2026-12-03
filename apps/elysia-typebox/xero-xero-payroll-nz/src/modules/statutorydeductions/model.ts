import { t, type UnwrapSchema } from 'elysia'

export const StatutorydeductionsModel = {
  getStatutoryDeductionsQuery: t.Object({
    page: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
  getStatutoryDeductionsHeaders: t.Object({ 'xero-tenant-id': t.String() }),
  getStatutoryDeductionParams: t.Object({ id: t.String({ format: 'uuid' }) }),
  getStatutoryDeductionHeaders: t.Object({ 'xero-tenant-id': t.String() }),
} as const

export type StatutorydeductionsModel = {
  [k in keyof typeof StatutorydeductionsModel]: UnwrapSchema<(typeof StatutorydeductionsModel)[k]>
}
