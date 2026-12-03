import { t, type UnwrapSchema } from 'elysia'

export const XAmzTargetComputeoptimizerserviceGetec2instancerecommendationsModel = {
  GetEC2InstanceRecommendationsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
    'x-amz-target': t.Literal('ComputeOptimizerService.GetEC2InstanceRecommendations'),
  }),
} as const

export type XAmzTargetComputeoptimizerserviceGetec2instancerecommendationsModel = {
  [
    k in keyof typeof XAmzTargetComputeoptimizerserviceGetec2instancerecommendationsModel
  ]: UnwrapSchema<(typeof XAmzTargetComputeoptimizerserviceGetec2instancerecommendationsModel)[k]>
}
