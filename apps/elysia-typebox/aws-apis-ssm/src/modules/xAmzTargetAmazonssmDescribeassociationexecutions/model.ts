import { t, type UnwrapSchema } from 'elysia'

export const XAmzTargetAmazonssmDescribeassociationexecutionsModel = {
  DescribeAssociationExecutionsQuery: t.Object({
    MaxResults: t.Optional(t.String()),
    NextToken: t.Optional(t.String()),
  }),
  DescribeAssociationExecutionsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
    'x-amz-target': t.Literal('AmazonSSM.DescribeAssociationExecutions'),
  }),
} as const

export type XAmzTargetAmazonssmDescribeassociationexecutionsModel = {
  [k in keyof typeof XAmzTargetAmazonssmDescribeassociationexecutionsModel]: UnwrapSchema<
    (typeof XAmzTargetAmazonssmDescribeassociationexecutionsModel)[k]
  >
}
