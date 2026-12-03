import { t, type UnwrapSchema } from 'elysia'

export const ActionDescribeeventsModel = {
  GET_DescribeEventsQuery: t.Object({
    ApplicationName: t.Optional(t.String({ minLength: 1, maxLength: 100 })),
    VersionLabel: t.Optional(t.String({ minLength: 1, maxLength: 100 })),
    TemplateName: t.Optional(t.String({ minLength: 1, maxLength: 100 })),
    EnvironmentId: t.Optional(t.String()),
    EnvironmentName: t.Optional(t.String({ minLength: 4, maxLength: 40 })),
    PlatformArn: t.Optional(t.String()),
    RequestId: t.Optional(t.String()),
    Severity: t.Optional(
      t.UnionEnum(['TRACE', 'DEBUG', 'INFO', 'WARN', 'ERROR', 'FATAL'], { default: undefined }),
    ),
    StartTime: t.Optional(t.Date()),
    EndTime: t.Optional(t.Date()),
    MaxRecords: t.Optional(t.Integer({ minimum: 1, maximum: 1000 })),
    NextToken: t.Optional(t.String()),
    Action: t.Literal('DescribeEvents'),
    Version: t.Literal('2010-12-01'),
  }),
  GET_DescribeEventsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_DescribeEventsQuery: t.Object({
    MaxRecords: t.Optional(t.String()),
    NextToken: t.Optional(t.String()),
    Action: t.Literal('DescribeEvents'),
    Version: t.Literal('2010-12-01'),
  }),
  POST_DescribeEventsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionDescribeeventsModel = {
  [k in keyof typeof ActionDescribeeventsModel]: UnwrapSchema<(typeof ActionDescribeeventsModel)[k]>
}
