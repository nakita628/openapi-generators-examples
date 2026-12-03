import { t, type UnwrapSchema } from 'elysia'
import { FilterSchema } from '../../components/schemas'

export const ActionDescribereserveddbinstancesofferingsModel = {
  GET_DescribeReservedDBInstancesOfferingsQuery: t.Object({
    ReservedDBInstancesOfferingId: t.Optional(t.String()),
    DBInstanceClass: t.Optional(t.String()),
    Duration: t.Optional(t.String()),
    ProductDescription: t.Optional(t.String()),
    OfferingType: t.Optional(t.String()),
    MultiAZ: t.Optional(t.Boolean()),
    Filters: t.Optional(t.Array(t.Intersect([FilterSchema, t.Unknown()]))),
    MaxRecords: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    Marker: t.Optional(t.String()),
    Action: t.Literal('DescribeReservedDBInstancesOfferings'),
    Version: t.Literal('2014-10-31'),
  }),
  GET_DescribeReservedDBInstancesOfferingsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_DescribeReservedDBInstancesOfferingsQuery: t.Object({
    MaxRecords: t.Optional(t.String()),
    Marker: t.Optional(t.String()),
    Action: t.Literal('DescribeReservedDBInstancesOfferings'),
    Version: t.Literal('2014-10-31'),
  }),
  POST_DescribeReservedDBInstancesOfferingsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionDescribereserveddbinstancesofferingsModel = {
  [k in keyof typeof ActionDescribereserveddbinstancesofferingsModel]: UnwrapSchema<
    (typeof ActionDescribereserveddbinstancesofferingsModel)[k]
  >
}
