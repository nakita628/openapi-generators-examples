import { t, type UnwrapSchema } from 'elysia'

export const ActionDescribespotfleetrequesthistoryModel = {
  GET_DescribeSpotFleetRequestHistoryQuery: t.Object({
    DryRun: t.Optional(t.Boolean()),
    EventType: t.Optional(
      t.UnionEnum(['instanceChange', 'fleetRequestChange', 'error', 'information'], {
        default: undefined,
      }),
    ),
    MaxResults: t.Optional(t.Integer({ minimum: 1, maximum: 1000 })),
    NextToken: t.Optional(t.String()),
    SpotFleetRequestId: t.String(),
    StartTime: t.Date(),
    Action: t.Literal('DescribeSpotFleetRequestHistory'),
    Version: t.Literal('2016-11-15'),
  }),
  GET_DescribeSpotFleetRequestHistoryHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_DescribeSpotFleetRequestHistoryQuery: t.Object({
    Action: t.Literal('DescribeSpotFleetRequestHistory'),
    Version: t.Literal('2016-11-15'),
  }),
  POST_DescribeSpotFleetRequestHistoryHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionDescribespotfleetrequesthistoryModel = {
  [k in keyof typeof ActionDescribespotfleetrequesthistoryModel]: UnwrapSchema<
    (typeof ActionDescribespotfleetrequesthistoryModel)[k]
  >
}
