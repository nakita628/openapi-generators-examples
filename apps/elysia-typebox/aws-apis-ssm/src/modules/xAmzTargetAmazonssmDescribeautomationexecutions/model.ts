import { t, type UnwrapSchema } from 'elysia'

export const XAmzTargetAmazonssmDescribeautomationexecutionsModel = {
  DescribeAutomationExecutionsQuery: t.Object({
    MaxResults: t.Optional(t.String()),
    NextToken: t.Optional(t.String()),
  }),
  DescribeAutomationExecutionsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
    'x-amz-target': t.Literal('AmazonSSM.DescribeAutomationExecutions'),
  }),
} as const

export type XAmzTargetAmazonssmDescribeautomationexecutionsModel = {
  [k in keyof typeof XAmzTargetAmazonssmDescribeautomationexecutionsModel]: UnwrapSchema<
    (typeof XAmzTargetAmazonssmDescribeautomationexecutionsModel)[k]
  >
}
