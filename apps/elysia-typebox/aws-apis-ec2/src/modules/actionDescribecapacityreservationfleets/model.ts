import { t, type UnwrapSchema } from 'elysia'
import { FilterSchema } from '../../components/schemas'

export const ActionDescribecapacityreservationfleetsModel = {
  GET_DescribeCapacityReservationFleetsQuery: t.Object({
    CapacityReservationFleetId: t.Optional(t.Array(t.String())),
    NextToken: t.Optional(t.String()),
    MaxResults: t.Optional(t.Integer({ minimum: 1, maximum: 100 })),
    Filter: t.Optional(t.Array(t.Intersect([FilterSchema, t.Unknown()]))),
    DryRun: t.Optional(t.Boolean()),
    Action: t.Literal('DescribeCapacityReservationFleets'),
    Version: t.Literal('2016-11-15'),
  }),
  GET_DescribeCapacityReservationFleetsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_DescribeCapacityReservationFleetsQuery: t.Object({
    MaxResults: t.Optional(t.String()),
    NextToken: t.Optional(t.String()),
    Action: t.Literal('DescribeCapacityReservationFleets'),
    Version: t.Literal('2016-11-15'),
  }),
  POST_DescribeCapacityReservationFleetsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionDescribecapacityreservationfleetsModel = {
  [k in keyof typeof ActionDescribecapacityreservationfleetsModel]: UnwrapSchema<
    (typeof ActionDescribecapacityreservationfleetsModel)[k]
  >
}
