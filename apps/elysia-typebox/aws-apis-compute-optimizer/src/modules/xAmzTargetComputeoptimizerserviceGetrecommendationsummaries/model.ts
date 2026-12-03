import { t, type UnwrapSchema } from 'elysia'

export const XAmzTargetComputeoptimizerserviceGetrecommendationsummariesModel = {
  GetRecommendationSummariesQuery: t.Object({
    maxResults: t.Optional(t.String()),
    nextToken: t.Optional(t.String()),
  }),
  GetRecommendationSummariesHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
    'x-amz-target': t.Literal('ComputeOptimizerService.GetRecommendationSummaries'),
  }),
} as const

export type XAmzTargetComputeoptimizerserviceGetrecommendationsummariesModel = {
  [
    k in keyof typeof XAmzTargetComputeoptimizerserviceGetrecommendationsummariesModel
  ]: UnwrapSchema<(typeof XAmzTargetComputeoptimizerserviceGetrecommendationsummariesModel)[k]>
}
