import { t, type UnwrapSchema } from 'elysia'

export const XAmzTargetAmazonssmDescribemaintenancewindowexecutionsModel = {
  DescribeMaintenanceWindowExecutionsQuery: t.Object({
    MaxResults: t.Optional(t.String()),
    NextToken: t.Optional(t.String()),
  }),
  DescribeMaintenanceWindowExecutionsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
    'x-amz-target': t.Literal('AmazonSSM.DescribeMaintenanceWindowExecutions'),
  }),
} as const

export type XAmzTargetAmazonssmDescribemaintenancewindowexecutionsModel = {
  [k in keyof typeof XAmzTargetAmazonssmDescribemaintenancewindowexecutionsModel]: UnwrapSchema<
    (typeof XAmzTargetAmazonssmDescribemaintenancewindowexecutionsModel)[k]
  >
}
