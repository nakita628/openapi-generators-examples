import { t, type UnwrapSchema } from 'elysia'
import { FilterSchema } from '../../components/schemas'

export const ActionDescribereserveddbinstancesModel = {
  GET_DescribeReservedDBInstancesQuery: t.Object({
    ReservedDBInstanceId: t.Optional(t.String()),
    ReservedDBInstancesOfferingId: t.Optional(t.String()),
    DBInstanceClass: t.Optional(t.String()),
    Duration: t.Optional(t.String()),
    ProductDescription: t.Optional(t.String()),
    OfferingType: t.Optional(t.String()),
    MultiAZ: t.Optional(t.Boolean()),
    LeaseId: t.Optional(t.String()),
    Filters: t.Optional(t.Array(t.Intersect([FilterSchema, t.Unknown()]))),
    MaxRecords: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    Marker: t.Optional(t.String()),
    Action: t.Literal('DescribeReservedDBInstances'),
    Version: t.Literal('2014-10-31'),
  }),
  GET_DescribeReservedDBInstancesHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_DescribeReservedDBInstancesQuery: t.Object({
    MaxRecords: t.Optional(t.String()),
    Marker: t.Optional(t.String()),
    Action: t.Literal('DescribeReservedDBInstances'),
    Version: t.Literal('2014-10-31'),
  }),
  POST_DescribeReservedDBInstancesHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionDescribereserveddbinstancesModel = {
  [k in keyof typeof ActionDescribereserveddbinstancesModel]: UnwrapSchema<
    (typeof ActionDescribereserveddbinstancesModel)[k]
  >
}
