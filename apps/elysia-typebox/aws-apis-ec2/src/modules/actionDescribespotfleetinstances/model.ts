import { t, type UnwrapSchema } from 'elysia'

export const ActionDescribespotfleetinstancesModel = {
  GET_DescribeSpotFleetInstancesQuery: t.Object({
    DryRun: t.Optional(t.Boolean()),
    MaxResults: t.Optional(t.Integer({ minimum: 1, maximum: 1000 })),
    NextToken: t.Optional(t.String()),
    SpotFleetRequestId: t.String(),
    Action: t.Literal('DescribeSpotFleetInstances'),
    Version: t.Literal('2016-11-15'),
  }),
  GET_DescribeSpotFleetInstancesHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_DescribeSpotFleetInstancesQuery: t.Object({
    Action: t.Literal('DescribeSpotFleetInstances'),
    Version: t.Literal('2016-11-15'),
  }),
  POST_DescribeSpotFleetInstancesHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionDescribespotfleetinstancesModel = {
  [k in keyof typeof ActionDescribespotfleetinstancesModel]: UnwrapSchema<
    (typeof ActionDescribespotfleetinstancesModel)[k]
  >
}
