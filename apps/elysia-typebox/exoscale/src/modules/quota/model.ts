import { t, type UnwrapSchema } from 'elysia'
import { QuotaSchema } from '../../components/schemas'

export const QuotaModel = {
  getQuotaParams: t.Object({ entity: t.String() }),
  listQuotasResponse200: t.Object({ quotas: t.Optional(t.Array(QuotaSchema)) }),
} as const

export type QuotaModel = { [k in keyof typeof QuotaModel]: UnwrapSchema<(typeof QuotaModel)[k]> }
