import { t, type UnwrapSchema } from 'elysia'
import { FilterSchema } from '../../components/schemas'

export const ActionDescribehostreservationofferingsModel = {
  GET_DescribeHostReservationOfferingsQuery: t.Object({
    Filter: t.Optional(t.Array(t.Intersect([FilterSchema, t.Unknown()]))),
    MaxDuration: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    MaxResults: t.Optional(t.Integer({ minimum: 5, maximum: 500 })),
    MinDuration: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    NextToken: t.Optional(t.String()),
    OfferingId: t.Optional(t.String()),
    Action: t.Literal('DescribeHostReservationOfferings'),
    Version: t.Literal('2016-11-15'),
  }),
  GET_DescribeHostReservationOfferingsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_DescribeHostReservationOfferingsQuery: t.Object({
    MaxResults: t.Optional(t.String()),
    NextToken: t.Optional(t.String()),
    Action: t.Literal('DescribeHostReservationOfferings'),
    Version: t.Literal('2016-11-15'),
  }),
  POST_DescribeHostReservationOfferingsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionDescribehostreservationofferingsModel = {
  [k in keyof typeof ActionDescribehostreservationofferingsModel]: UnwrapSchema<
    (typeof ActionDescribehostreservationofferingsModel)[k]
  >
}
