import { t, type UnwrapSchema } from 'elysia'

export const XAmzTargetAmazonssmDescribeinstancepatchesModel = {
  DescribeInstancePatchesQuery: t.Object({
    MaxResults: t.Optional(t.String()),
    NextToken: t.Optional(t.String()),
  }),
  DescribeInstancePatchesHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
    'x-amz-target': t.Literal('AmazonSSM.DescribeInstancePatches'),
  }),
} as const

export type XAmzTargetAmazonssmDescribeinstancepatchesModel = {
  [k in keyof typeof XAmzTargetAmazonssmDescribeinstancepatchesModel]: UnwrapSchema<
    (typeof XAmzTargetAmazonssmDescribeinstancepatchesModel)[k]
  >
}
