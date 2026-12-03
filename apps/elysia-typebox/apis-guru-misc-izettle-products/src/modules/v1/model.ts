import { t, type UnwrapSchema } from 'elysia'
import { TaxRatesResponseSchema } from '../../components/schemas'

export const V1Model = {
  getTaxRatesResponse200: t.Array(TaxRatesResponseSchema),
  getTaxRateParams: t.Object({ taxRateUuid: t.String({ format: 'uuid' }) }),
  updateTaxRateParams: t.Object({ taxRateUuid: t.String({ format: 'uuid' }) }),
  deleteTaxRateParams: t.Object({ taxRateUuid: t.String({ format: 'uuid' }) }),
} as const

export type V1Model = { [k in keyof typeof V1Model]: UnwrapSchema<(typeof V1Model)[k]> }
