import { t, type UnwrapSchema } from 'elysia'

export const ActionDescribeeventsModel = {
  GET_DescribeEventsQuery: t.Object({
    SourceIdentifier: t.Optional(t.String()),
    SourceType: t.Optional(
      t.UnionEnum(
        [
          'cache-cluster',
          'cache-parameter-group',
          'cache-security-group',
          'cache-subnet-group',
          'replication-group',
          'user',
          'user-group',
        ],
        { default: undefined },
      ),
    ),
    StartTime: t.Optional(t.Date()),
    EndTime: t.Optional(t.Date()),
    Duration: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    MaxRecords: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    Marker: t.Optional(t.String()),
    Action: t.Literal('DescribeEvents'),
    Version: t.Literal('2015-02-02'),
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
    Marker: t.Optional(t.String()),
    Action: t.Literal('DescribeEvents'),
    Version: t.Literal('2015-02-02'),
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
