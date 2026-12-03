import { t, type UnwrapSchema } from 'elysia'

export const XAmzTargetAmazonforecastListdatasetgroupsModel = {
  ListDatasetGroupsQuery: t.Object({
    MaxResults: t.Optional(t.String()),
    NextToken: t.Optional(t.String()),
  }),
  ListDatasetGroupsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
    'x-amz-target': t.Literal('AmazonForecast.ListDatasetGroups'),
  }),
} as const

export type XAmzTargetAmazonforecastListdatasetgroupsModel = {
  [k in keyof typeof XAmzTargetAmazonforecastListdatasetgroupsModel]: UnwrapSchema<
    (typeof XAmzTargetAmazonforecastListdatasetgroupsModel)[k]
  >
}
