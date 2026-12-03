import { t, type UnwrapSchema } from 'elysia'

export const XAmzTargetComputeoptimizerserviceExportec2instancerecommendationsModel = {
  ExportEC2InstanceRecommendationsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
    'x-amz-target': t.Literal('ComputeOptimizerService.ExportEC2InstanceRecommendations'),
  }),
} as const

export type XAmzTargetComputeoptimizerserviceExportec2instancerecommendationsModel = {
  [
    k in keyof typeof XAmzTargetComputeoptimizerserviceExportec2instancerecommendationsModel
  ]: UnwrapSchema<
    (typeof XAmzTargetComputeoptimizerserviceExportec2instancerecommendationsModel)[k]
  >
}
