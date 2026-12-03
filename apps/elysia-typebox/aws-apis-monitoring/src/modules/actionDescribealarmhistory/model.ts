import { t, type UnwrapSchema } from 'elysia'

export const ActionDescribealarmhistoryModel = {
  GET_DescribeAlarmHistoryQuery: t.Object({
    AlarmName: t.Optional(t.String({ minLength: 1, maxLength: 255 })),
    AlarmTypes: t.Optional(
      t.Array(t.UnionEnum(['CompositeAlarm', 'MetricAlarm'], { default: undefined })),
    ),
    HistoryItemType: t.Optional(
      t.UnionEnum(['ConfigurationUpdate', 'StateUpdate', 'Action'], { default: undefined }),
    ),
    StartDate: t.Optional(t.Date()),
    EndDate: t.Optional(t.Date()),
    MaxRecords: t.Optional(t.Integer({ minimum: 1, maximum: 100 })),
    NextToken: t.Optional(t.String()),
    ScanBy: t.Optional(
      t.UnionEnum(['TimestampDescending', 'TimestampAscending'], { default: undefined }),
    ),
    Action: t.Literal('DescribeAlarmHistory'),
    Version: t.Literal('2010-08-01'),
  }),
  GET_DescribeAlarmHistoryHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_DescribeAlarmHistoryQuery: t.Object({
    MaxRecords: t.Optional(t.String()),
    NextToken: t.Optional(t.String()),
    Action: t.Literal('DescribeAlarmHistory'),
    Version: t.Literal('2010-08-01'),
  }),
  POST_DescribeAlarmHistoryHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionDescribealarmhistoryModel = {
  [k in keyof typeof ActionDescribealarmhistoryModel]: UnwrapSchema<
    (typeof ActionDescribealarmhistoryModel)[k]
  >
}
