import { t, type UnwrapSchema } from 'elysia'

export const V1Model = {
  getPaymentLinksQuery: t.Object({
    page: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: 0 }),
    ),
    limit: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: 25 }),
    ),
    merchantId: t.String({ pattern: '[0-9]+' }),
    accountId: t.String({ pattern: '[0-9]+' }),
    portalId: t.String({ pattern: '[0-9]+' }),
    mode: t.String({ pattern: 'live|test' }),
  }),
  getPaymentLinkParams: t.Object({
    linkId: t.String({ pattern: '[0N1RWU4X6F8Z9ALBQC3EG5HJKM2PS7TVDY]{32}' }),
  }),
  updatePaymentLinkParams: t.Object({
    linkId: t.String({ pattern: '[0N1RWU4X6F8Z9ALBQC3EG5HJKM2PS7TVDY]{32}' }),
  }),
} as const

export type V1Model = { [k in keyof typeof V1Model]: UnwrapSchema<(typeof V1Model)[k]> }
