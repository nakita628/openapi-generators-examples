import { t, type UnwrapSchema } from 'elysia'

export const XAmzTargetAmazondaxv3DescribeparametergroupsModel = {
  DescribeParameterGroupsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
    'x-amz-target': t.Literal('AmazonDAXV3.DescribeParameterGroups'),
  }),
} as const

export type XAmzTargetAmazondaxv3DescribeparametergroupsModel = {
  [k in keyof typeof XAmzTargetAmazondaxv3DescribeparametergroupsModel]: UnwrapSchema<
    (typeof XAmzTargetAmazondaxv3DescribeparametergroupsModel)[k]
  >
}
