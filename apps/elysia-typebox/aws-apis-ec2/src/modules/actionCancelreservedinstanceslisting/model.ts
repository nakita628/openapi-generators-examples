import { t, type UnwrapSchema } from 'elysia'

export const ActionCancelreservedinstanceslistingModel = {
  GET_CancelReservedInstancesListingQuery: t.Object({
    ReservedInstancesListingId: t.String(),
    Action: t.Literal('CancelReservedInstancesListing'),
    Version: t.Literal('2016-11-15'),
  }),
  GET_CancelReservedInstancesListingHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_CancelReservedInstancesListingQuery: t.Object({
    Action: t.Literal('CancelReservedInstancesListing'),
    Version: t.Literal('2016-11-15'),
  }),
  POST_CancelReservedInstancesListingHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionCancelreservedinstanceslistingModel = {
  [k in keyof typeof ActionCancelreservedinstanceslistingModel]: UnwrapSchema<
    (typeof ActionCancelreservedinstanceslistingModel)[k]
  >
}
