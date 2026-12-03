import { t, type UnwrapSchema } from 'elysia'
import { TeamDepthChartSchema } from '../../components/schemas'

export const DepthchartsModel = {
  DepthChartsParams: t.Object({ format: t.UnionEnum(['XML', 'JSON'], { default: undefined }) }),
  DepthChartsResponse200: t.Array(TeamDepthChartSchema),
} as const

export type DepthchartsModel = {
  [k in keyof typeof DepthchartsModel]: UnwrapSchema<(typeof DepthchartsModel)[k]>
}
