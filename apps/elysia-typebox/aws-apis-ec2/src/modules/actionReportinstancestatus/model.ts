import { t, type UnwrapSchema } from 'elysia'

export const ActionReportinstancestatusModel = {
  GET_ReportInstanceStatusQuery: t.Object({
    Description: t.Optional(t.String()),
    DryRun: t.Optional(t.Boolean()),
    EndTime: t.Optional(t.Date()),
    InstanceId: t.Array(t.String()),
    ReasonCode: t.Array(
      t.UnionEnum(
        [
          'instance-stuck-in-state',
          'unresponsive',
          'not-accepting-credentials',
          'password-not-available',
          'performance-network',
          'performance-instance-store',
          'performance-ebs-volume',
          'performance-other',
          'other',
        ],
        { default: undefined },
      ),
    ),
    StartTime: t.Optional(t.Date()),
    Status: t.UnionEnum(['ok', 'impaired'], { default: undefined }),
    Action: t.Literal('ReportInstanceStatus'),
    Version: t.Literal('2016-11-15'),
  }),
  GET_ReportInstanceStatusHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_ReportInstanceStatusQuery: t.Object({
    Action: t.Literal('ReportInstanceStatus'),
    Version: t.Literal('2016-11-15'),
  }),
  POST_ReportInstanceStatusHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionReportinstancestatusModel = {
  [k in keyof typeof ActionReportinstancestatusModel]: UnwrapSchema<
    (typeof ActionReportinstancestatusModel)[k]
  >
}
