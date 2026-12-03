import { t, type UnwrapSchema } from 'elysia'

export const ActionCancelcapacityreservationfleetsModel = {
  GET_CancelCapacityReservationFleetsQuery: t.Object({
    DryRun: t.Optional(t.Boolean()),
    CapacityReservationFleetId: t.Array(t.String()),
    Action: t.Literal('CancelCapacityReservationFleets'),
    Version: t.Literal('2016-11-15'),
  }),
  GET_CancelCapacityReservationFleetsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_CancelCapacityReservationFleetsQuery: t.Object({
    Action: t.Literal('CancelCapacityReservationFleets'),
    Version: t.Literal('2016-11-15'),
  }),
  POST_CancelCapacityReservationFleetsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionCancelcapacityreservationfleetsModel = {
  [k in keyof typeof ActionCancelcapacityreservationfleetsModel]: UnwrapSchema<
    (typeof ActionCancelcapacityreservationfleetsModel)[k]
  >
}
