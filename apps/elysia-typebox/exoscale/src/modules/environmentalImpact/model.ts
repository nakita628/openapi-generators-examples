import { t, type UnwrapSchema } from 'elysia'
import { ImpactValueWithUnitSchema } from '../../components/schemas'

export const EnvironmentalImpactModel = {
  getImpactEstimateBody: t.Object({ sku: t.String(), metadata: t.Optional(t.Object({})) }),
  getImpactEstimateResponse200: t.Object({
    impact: t.Record(t.String(), ImpactValueWithUnitSchema),
  }),
  getImpactReportQuery: t.Object({ from: t.Optional(t.String()), to: t.Optional(t.String()) }),
} as const

export type EnvironmentalImpactModel = {
  [k in keyof typeof EnvironmentalImpactModel]: UnwrapSchema<(typeof EnvironmentalImpactModel)[k]>
}
