import { t, type UnwrapSchema } from 'elysia'

export const ActionDescribefleethistoryModel = {
  GET_DescribeFleetHistoryQuery: t.Object({
    DryRun: t.Optional(t.Boolean()),
    EventType: t.Optional(
      t.UnionEnum(['instance-change', 'fleet-change', 'service-error'], { default: undefined }),
    ),
    MaxResults: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    NextToken: t.Optional(t.String()),
    FleetId: t.String(),
    StartTime: t.Date(),
    Action: t.Literal('DescribeFleetHistory'),
    Version: t.Literal('2016-11-15'),
  }),
  GET_DescribeFleetHistoryHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_DescribeFleetHistoryQuery: t.Object({
    Action: t.Literal('DescribeFleetHistory'),
    Version: t.Literal('2016-11-15'),
  }),
  POST_DescribeFleetHistoryHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionDescribefleethistoryModel = {
  [k in keyof typeof ActionDescribefleethistoryModel]: UnwrapSchema<
    (typeof ActionDescribefleethistoryModel)[k]
  >
}
