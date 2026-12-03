import { t, type UnwrapSchema } from 'elysia'

export const ActionDescribealarmsModel = {
  GET_DescribeAlarmsQuery: t.Object({
    AlarmNames: t.Optional(t.Array(t.String({ minLength: 1, maxLength: 255 }), { maxItems: 100 })),
    AlarmNamePrefix: t.Optional(t.String({ minLength: 1, maxLength: 255 })),
    AlarmTypes: t.Optional(
      t.Array(t.UnionEnum(['CompositeAlarm', 'MetricAlarm'], { default: undefined })),
    ),
    ChildrenOfAlarmName: t.Optional(t.String({ minLength: 1, maxLength: 255 })),
    ParentsOfAlarmName: t.Optional(t.String({ minLength: 1, maxLength: 255 })),
    StateValue: t.Optional(
      t.UnionEnum(['OK', 'ALARM', 'INSUFFICIENT_DATA'], { default: undefined }),
    ),
    ActionPrefix: t.Optional(t.String({ minLength: 1, maxLength: 1024 })),
    MaxRecords: t.Optional(t.Integer({ minimum: 1, maximum: 100 })),
    NextToken: t.Optional(t.String()),
    Action: t.Literal('DescribeAlarms'),
    Version: t.Literal('2010-08-01'),
  }),
  GET_DescribeAlarmsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_DescribeAlarmsQuery: t.Object({
    MaxRecords: t.Optional(t.String()),
    NextToken: t.Optional(t.String()),
    Action: t.Literal('DescribeAlarms'),
    Version: t.Literal('2010-08-01'),
  }),
  POST_DescribeAlarmsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionDescribealarmsModel = {
  [k in keyof typeof ActionDescribealarmsModel]: UnwrapSchema<(typeof ActionDescribealarmsModel)[k]>
}
