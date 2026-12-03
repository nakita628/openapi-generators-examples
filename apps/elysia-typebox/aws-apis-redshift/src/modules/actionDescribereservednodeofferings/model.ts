import { t, type UnwrapSchema } from 'elysia'

export const ActionDescribereservednodeofferingsModel = {
  GET_DescribeReservedNodeOfferingsQuery: t.Object({
    ReservedNodeOfferingId: t.Optional(t.String({ maxLength: 2147483647 })),
    MaxRecords: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    Marker: t.Optional(t.String({ maxLength: 2147483647 })),
    Action: t.Literal('DescribeReservedNodeOfferings'),
    Version: t.Literal('2012-12-01'),
  }),
  GET_DescribeReservedNodeOfferingsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_DescribeReservedNodeOfferingsQuery: t.Object({
    MaxRecords: t.Optional(t.String()),
    Marker: t.Optional(t.String()),
    Action: t.Literal('DescribeReservedNodeOfferings'),
    Version: t.Literal('2012-12-01'),
  }),
  POST_DescribeReservedNodeOfferingsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionDescribereservednodeofferingsModel = {
  [k in keyof typeof ActionDescribereservednodeofferingsModel]: UnwrapSchema<
    (typeof ActionDescribereservednodeofferingsModel)[k]
  >
}
