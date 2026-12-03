import { t, type UnwrapSchema } from 'elysia'

export const XAmzTargetAwsinsightsindexserviceListcostallocationtagsModel = {
  ListCostAllocationTagsQuery: t.Object({
    MaxResults: t.Optional(t.String()),
    NextToken: t.Optional(t.String()),
  }),
  ListCostAllocationTagsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
    'x-amz-target': t.Literal('AWSInsightsIndexService.ListCostAllocationTags'),
  }),
} as const

export type XAmzTargetAwsinsightsindexserviceListcostallocationtagsModel = {
  [k in keyof typeof XAmzTargetAwsinsightsindexserviceListcostallocationtagsModel]: UnwrapSchema<
    (typeof XAmzTargetAwsinsightsindexserviceListcostallocationtagsModel)[k]
  >
}
