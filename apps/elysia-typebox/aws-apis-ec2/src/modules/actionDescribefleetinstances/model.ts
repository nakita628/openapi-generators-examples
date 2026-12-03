import { t, type UnwrapSchema } from 'elysia'
import { FilterSchema } from '../../components/schemas'

export const ActionDescribefleetinstancesModel = {
  GET_DescribeFleetInstancesQuery: t.Object({
    DryRun: t.Optional(t.Boolean()),
    MaxResults: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    NextToken: t.Optional(t.String()),
    FleetId: t.String(),
    Filter: t.Optional(t.Array(t.Intersect([FilterSchema, t.Unknown()]))),
    Action: t.Literal('DescribeFleetInstances'),
    Version: t.Literal('2016-11-15'),
  }),
  GET_DescribeFleetInstancesHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_DescribeFleetInstancesQuery: t.Object({
    Action: t.Literal('DescribeFleetInstances'),
    Version: t.Literal('2016-11-15'),
  }),
  POST_DescribeFleetInstancesHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionDescribefleetinstancesModel = {
  [k in keyof typeof ActionDescribefleetinstancesModel]: UnwrapSchema<
    (typeof ActionDescribefleetinstancesModel)[k]
  >
}
