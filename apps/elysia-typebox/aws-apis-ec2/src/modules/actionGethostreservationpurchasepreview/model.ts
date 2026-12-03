import { t, type UnwrapSchema } from 'elysia'

export const ActionGethostreservationpurchasepreviewModel = {
  GET_GetHostReservationPurchasePreviewQuery: t.Object({
    HostIdSet: t.Array(t.String()),
    OfferingId: t.String(),
    Action: t.Literal('GetHostReservationPurchasePreview'),
    Version: t.Literal('2016-11-15'),
  }),
  GET_GetHostReservationPurchasePreviewHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_GetHostReservationPurchasePreviewQuery: t.Object({
    Action: t.Literal('GetHostReservationPurchasePreview'),
    Version: t.Literal('2016-11-15'),
  }),
  POST_GetHostReservationPurchasePreviewHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionGethostreservationpurchasepreviewModel = {
  [k in keyof typeof ActionGethostreservationpurchasepreviewModel]: UnwrapSchema<
    (typeof ActionGethostreservationpurchasepreviewModel)[k]
  >
}
