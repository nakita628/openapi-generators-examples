import { t, type UnwrapSchema } from 'elysia'
import { TagSpecificationSchema } from '../../components/schemas'

export const ActionPurchasehostreservationModel = {
  GET_PurchaseHostReservationQuery: t.Object({
    ClientToken: t.Optional(t.String()),
    CurrencyCode: t.Optional(t.Literal('USD')),
    HostIdSet: t.Array(t.String()),
    LimitPrice: t.Optional(t.String()),
    OfferingId: t.String(),
    TagSpecification: t.Optional(t.Array(t.Intersect([TagSpecificationSchema, t.Unknown()]))),
    Action: t.Literal('PurchaseHostReservation'),
    Version: t.Literal('2016-11-15'),
  }),
  GET_PurchaseHostReservationHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_PurchaseHostReservationQuery: t.Object({
    Action: t.Literal('PurchaseHostReservation'),
    Version: t.Literal('2016-11-15'),
  }),
  POST_PurchaseHostReservationHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionPurchasehostreservationModel = {
  [k in keyof typeof ActionPurchasehostreservationModel]: UnwrapSchema<
    (typeof ActionPurchasehostreservationModel)[k]
  >
}
