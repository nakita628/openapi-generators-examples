import { t, type UnwrapSchema } from 'elysia'

export const XAmzTargetAmazonathenaListcapacityreservationsModel = {
  ListCapacityReservationsQuery: t.Object({
    MaxResults: t.Optional(t.String()),
    NextToken: t.Optional(t.String()),
  }),
  ListCapacityReservationsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
    'x-amz-target': t.Literal('AmazonAthena.ListCapacityReservations'),
  }),
} as const

export type XAmzTargetAmazonathenaListcapacityreservationsModel = {
  [k in keyof typeof XAmzTargetAmazonathenaListcapacityreservationsModel]: UnwrapSchema<
    (typeof XAmzTargetAmazonathenaListcapacityreservationsModel)[k]
  >
}
