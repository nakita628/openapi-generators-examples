import { t, type UnwrapSchema } from 'elysia'

export const ActionGetreservednodeexchangeofferingsModel = {
  GET_GetReservedNodeExchangeOfferingsQuery: t.Object({
    ReservedNodeId: t.String({ maxLength: 2147483647 }),
    MaxRecords: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    Marker: t.Optional(t.String({ maxLength: 2147483647 })),
    Action: t.Literal('GetReservedNodeExchangeOfferings'),
    Version: t.Literal('2012-12-01'),
  }),
  GET_GetReservedNodeExchangeOfferingsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_GetReservedNodeExchangeOfferingsQuery: t.Object({
    MaxRecords: t.Optional(t.String()),
    Marker: t.Optional(t.String()),
    Action: t.Literal('GetReservedNodeExchangeOfferings'),
    Version: t.Literal('2012-12-01'),
  }),
  POST_GetReservedNodeExchangeOfferingsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionGetreservednodeexchangeofferingsModel = {
  [k in keyof typeof ActionGetreservednodeexchangeofferingsModel]: UnwrapSchema<
    (typeof ActionGetreservednodeexchangeofferingsModel)[k]
  >
}
