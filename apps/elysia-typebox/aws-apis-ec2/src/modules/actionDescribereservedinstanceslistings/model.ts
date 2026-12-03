import { t, type UnwrapSchema } from 'elysia'
import { FilterSchema } from '../../components/schemas'

export const ActionDescribereservedinstanceslistingsModel = {
  GET_DescribeReservedInstancesListingsQuery: t.Object({
    Filter: t.Optional(t.Array(t.Intersect([FilterSchema, t.Unknown()]))),
    ReservedInstancesId: t.Optional(t.String()),
    ReservedInstancesListingId: t.Optional(t.String()),
    Action: t.Literal('DescribeReservedInstancesListings'),
    Version: t.Literal('2016-11-15'),
  }),
  GET_DescribeReservedInstancesListingsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_DescribeReservedInstancesListingsQuery: t.Object({
    Action: t.Literal('DescribeReservedInstancesListings'),
    Version: t.Literal('2016-11-15'),
  }),
  POST_DescribeReservedInstancesListingsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionDescribereservedinstanceslistingsModel = {
  [k in keyof typeof ActionDescribereservedinstanceslistingsModel]: UnwrapSchema<
    (typeof ActionDescribereservedinstanceslistingsModel)[k]
  >
}
