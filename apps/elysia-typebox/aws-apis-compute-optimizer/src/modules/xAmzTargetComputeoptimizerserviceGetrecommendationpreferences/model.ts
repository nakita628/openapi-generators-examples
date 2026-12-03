import { t, type UnwrapSchema } from 'elysia'

export const XAmzTargetComputeoptimizerserviceGetrecommendationpreferencesModel = {
  GetRecommendationPreferencesQuery: t.Object({
    maxResults: t.Optional(t.String()),
    nextToken: t.Optional(t.String()),
  }),
  GetRecommendationPreferencesHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
    'x-amz-target': t.Literal('ComputeOptimizerService.GetRecommendationPreferences'),
  }),
} as const

export type XAmzTargetComputeoptimizerserviceGetrecommendationpreferencesModel = {
  [
    k in keyof typeof XAmzTargetComputeoptimizerserviceGetrecommendationpreferencesModel
  ]: UnwrapSchema<(typeof XAmzTargetComputeoptimizerserviceGetrecommendationpreferencesModel)[k]>
}
