import { t, type UnwrapSchema } from 'elysia'
import { FilterSchema } from '../../components/schemas'

export const ActionDescribeeventsModel = {
  GET_DescribeEventsQuery: t.Object({
    SourceIdentifier: t.Optional(t.String()),
    SourceType: t.Optional(
      t.UnionEnum(
        [
          'db-instance',
          'db-parameter-group',
          'db-security-group',
          'db-snapshot',
          'db-cluster',
          'db-cluster-snapshot',
          'custom-engine-version',
          'db-proxy',
          'blue-green-deployment',
        ],
        { default: undefined },
      ),
    ),
    StartTime: t.Optional(t.Date()),
    EndTime: t.Optional(t.Date()),
    Duration: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    EventCategories: t.Optional(t.Array(t.String())),
    Filters: t.Optional(t.Array(t.Intersect([FilterSchema, t.Unknown()]))),
    MaxRecords: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    Marker: t.Optional(t.String()),
    Action: t.Literal('DescribeEvents'),
    Version: t.Literal('2014-10-31'),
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
    Version: t.Literal('2014-10-31'),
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
