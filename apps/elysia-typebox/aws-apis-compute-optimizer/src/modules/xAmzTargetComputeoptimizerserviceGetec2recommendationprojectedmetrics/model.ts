import { t, type UnwrapSchema } from 'elysia'

export const XAmzTargetComputeoptimizerserviceGetec2recommendationprojectedmetricsModel = {
  GetEC2RecommendationProjectedMetricsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
    'x-amz-target': t.Literal('ComputeOptimizerService.GetEC2RecommendationProjectedMetrics'),
  }),
} as const

export type XAmzTargetComputeoptimizerserviceGetec2recommendationprojectedmetricsModel = {
  [
    k in keyof typeof XAmzTargetComputeoptimizerserviceGetec2recommendationprojectedmetricsModel
  ]: UnwrapSchema<
    (typeof XAmzTargetComputeoptimizerserviceGetec2recommendationprojectedmetricsModel)[k]
  >
}
