import { t, type UnwrapSchema } from 'elysia'

export const ActionDescribeeventsModel = {
  GET_DescribeEventsQuery: t.Object({
    SourceIdentifier: t.Optional(t.String({ maxLength: 2147483647 })),
    SourceType: t.Optional(
      t.UnionEnum(
        [
          'cluster',
          'cluster-parameter-group',
          'cluster-security-group',
          'cluster-snapshot',
          'scheduled-action',
        ],
        { default: undefined },
      ),
    ),
    StartTime: t.Optional(t.Date()),
    EndTime: t.Optional(t.Date()),
    Duration: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    MaxRecords: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    Marker: t.Optional(t.String({ maxLength: 2147483647 })),
    Action: t.Literal('DescribeEvents'),
    Version: t.Literal('2012-12-01'),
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
    Version: t.Literal('2012-12-01'),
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
