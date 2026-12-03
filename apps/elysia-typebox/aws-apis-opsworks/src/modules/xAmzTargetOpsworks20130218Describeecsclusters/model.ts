import { t, type UnwrapSchema } from 'elysia'

export const XAmzTargetOpsworks20130218DescribeecsclustersModel = {
  DescribeEcsClustersQuery: t.Object({
    MaxResults: t.Optional(t.String()),
    NextToken: t.Optional(t.String()),
  }),
  DescribeEcsClustersHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
    'x-amz-target': t.Literal('OpsWorks_20130218.DescribeEcsClusters'),
  }),
} as const

export type XAmzTargetOpsworks20130218DescribeecsclustersModel = {
  [k in keyof typeof XAmzTargetOpsworks20130218DescribeecsclustersModel]: UnwrapSchema<
    (typeof XAmzTargetOpsworks20130218DescribeecsclustersModel)[k]
  >
}
