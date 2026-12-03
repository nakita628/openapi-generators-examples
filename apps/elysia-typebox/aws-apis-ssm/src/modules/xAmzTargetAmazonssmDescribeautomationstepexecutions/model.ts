import { t, type UnwrapSchema } from 'elysia'

export const XAmzTargetAmazonssmDescribeautomationstepexecutionsModel = {
  DescribeAutomationStepExecutionsQuery: t.Object({
    MaxResults: t.Optional(t.String()),
    NextToken: t.Optional(t.String()),
  }),
  DescribeAutomationStepExecutionsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
    'x-amz-target': t.Literal('AmazonSSM.DescribeAutomationStepExecutions'),
  }),
} as const

export type XAmzTargetAmazonssmDescribeautomationstepexecutionsModel = {
  [k in keyof typeof XAmzTargetAmazonssmDescribeautomationstepexecutionsModel]: UnwrapSchema<
    (typeof XAmzTargetAmazonssmDescribeautomationstepexecutionsModel)[k]
  >
}
