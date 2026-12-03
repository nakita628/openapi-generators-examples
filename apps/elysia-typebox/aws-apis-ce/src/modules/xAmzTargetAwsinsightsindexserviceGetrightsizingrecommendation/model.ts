import { t, type UnwrapSchema } from 'elysia'

export const XAmzTargetAwsinsightsindexserviceGetrightsizingrecommendationModel = {
  GetRightsizingRecommendationHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
    'x-amz-target': t.Literal('AWSInsightsIndexService.GetRightsizingRecommendation'),
  }),
} as const

export type XAmzTargetAwsinsightsindexserviceGetrightsizingrecommendationModel = {
  [
    k in keyof typeof XAmzTargetAwsinsightsindexserviceGetrightsizingrecommendationModel
  ]: UnwrapSchema<(typeof XAmzTargetAwsinsightsindexserviceGetrightsizingrecommendationModel)[k]>
}
