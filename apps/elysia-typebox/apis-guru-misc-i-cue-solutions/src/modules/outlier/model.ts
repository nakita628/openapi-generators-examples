import { t, type UnwrapSchema } from 'elysia'
import { TimeSeriesOutliersResponseSchema } from '../../components/schemas'

export const OutlierModel = {
  postOutlierHeaders: t.Object({ token: t.Optional(t.String()) }),
  postOutlierResponse200: t.Array(TimeSeriesOutliersResponseSchema),
} as const

export type OutlierModel = {
  [k in keyof typeof OutlierModel]: UnwrapSchema<(typeof OutlierModel)[k]>
}
