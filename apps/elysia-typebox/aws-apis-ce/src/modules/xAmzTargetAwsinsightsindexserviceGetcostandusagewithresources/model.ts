import { t, type UnwrapSchema } from 'elysia'

export const XAmzTargetAwsinsightsindexserviceGetcostandusagewithresourcesModel = {
  GetCostAndUsageWithResourcesHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
    'x-amz-target': t.Literal('AWSInsightsIndexService.GetCostAndUsageWithResources'),
  }),
} as const

export type XAmzTargetAwsinsightsindexserviceGetcostandusagewithresourcesModel = {
  [
    k in keyof typeof XAmzTargetAwsinsightsindexserviceGetcostandusagewithresourcesModel
  ]: UnwrapSchema<(typeof XAmzTargetAwsinsightsindexserviceGetcostandusagewithresourcesModel)[k]>
}
