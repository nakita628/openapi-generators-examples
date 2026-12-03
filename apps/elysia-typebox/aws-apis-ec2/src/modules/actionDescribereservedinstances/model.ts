import { t, type UnwrapSchema } from 'elysia'
import { FilterSchema } from '../../components/schemas'

export const ActionDescribereservedinstancesModel = {
  GET_DescribeReservedInstancesQuery: t.Object({
    Filter: t.Optional(t.Array(t.Intersect([FilterSchema, t.Unknown()]))),
    OfferingClass: t.Optional(t.UnionEnum(['standard', 'convertible'], { default: undefined })),
    ReservedInstancesId: t.Optional(t.Array(t.String())),
    DryRun: t.Optional(t.Boolean()),
    OfferingType: t.Optional(
      t.UnionEnum(
        [
          'Heavy Utilization',
          'Medium Utilization',
          'Light Utilization',
          'No Upfront',
          'Partial Upfront',
          'All Upfront',
        ],
        { default: undefined },
      ),
    ),
    Action: t.Literal('DescribeReservedInstances'),
    Version: t.Literal('2016-11-15'),
  }),
  GET_DescribeReservedInstancesHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_DescribeReservedInstancesQuery: t.Object({
    Action: t.Literal('DescribeReservedInstances'),
    Version: t.Literal('2016-11-15'),
  }),
  POST_DescribeReservedInstancesHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionDescribereservedinstancesModel = {
  [k in keyof typeof ActionDescribereservedinstancesModel]: UnwrapSchema<
    (typeof ActionDescribereservedinstancesModel)[k]
  >
}
