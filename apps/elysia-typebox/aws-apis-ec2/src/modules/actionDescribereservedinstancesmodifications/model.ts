import { t, type UnwrapSchema } from 'elysia'
import { FilterSchema } from '../../components/schemas'

export const ActionDescribereservedinstancesmodificationsModel = {
  GET_DescribeReservedInstancesModificationsQuery: t.Object({
    Filter: t.Optional(t.Array(t.Intersect([FilterSchema, t.Unknown()]))),
    ReservedInstancesModificationId: t.Optional(t.Array(t.String())),
    NextToken: t.Optional(t.String()),
    Action: t.Literal('DescribeReservedInstancesModifications'),
    Version: t.Literal('2016-11-15'),
  }),
  GET_DescribeReservedInstancesModificationsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_DescribeReservedInstancesModificationsQuery: t.Object({
    NextToken: t.Optional(t.String()),
    Action: t.Literal('DescribeReservedInstancesModifications'),
    Version: t.Literal('2016-11-15'),
  }),
  POST_DescribeReservedInstancesModificationsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionDescribereservedinstancesmodificationsModel = {
  [k in keyof typeof ActionDescribereservedinstancesmodificationsModel]: UnwrapSchema<
    (typeof ActionDescribereservedinstancesmodificationsModel)[k]
  >
}
