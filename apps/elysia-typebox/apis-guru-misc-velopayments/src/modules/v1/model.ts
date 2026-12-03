import { t, type UnwrapSchema } from 'elysia'

export const V1Model = {
  veloAuthQuery: t.Object({ grant_type: t.Optional(t.String({ default: 'client_credentials' })) }),
  listFundingAuditDeltasQuery: t.Object({
    payorId: t.String({ format: 'uuid' }),
    updatedSince: t.Date(),
    page: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: 1 }),
    ),
    pageSize: t.Optional(t.Integer({ format: 'int32', minimum: 1, maximum: 100, default: 25 })),
  }),
  listPaymentChangesQuery: t.Object({
    payorId: t.String({ format: 'uuid' }),
    updatedSince: t.Date(),
    page: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: 1 }),
    ),
    pageSize: t.Optional(t.Integer({ format: 'int32', minimum: 1, maximum: 1000, default: 100 })),
  }),
  getFundingByIdV1Params: t.Object({ fundingId: t.String({ format: 'uuid' }) }),
  getFundingsV1Query: t.Object({
    payorId: t.String({ format: 'uuid' }),
    page: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: 1 }),
    ),
    pageSize: t.Optional(t.Integer({ format: 'int32', minimum: 1, maximum: 100, default: 25 })),
    sort: t.Optional(t.String()),
  }),
  getPayoutStatsV1Query: t.Object({ payorId: t.Optional(t.String({ format: 'uuid' })) }),
  withdrawPaymentParams: t.Object({ paymentId: t.String({ format: 'uuid' }) }),
  payorLinksV1Query: t.Object({
    descendantsOfPayor: t.Optional(t.String({ format: 'uuid' })),
    parentOfPayor: t.Optional(t.String({ format: 'uuid' })),
    fields: t.Optional(t.String()),
  }),
  getPayorByIdV1Params: t.Object({ payorId: t.String({ format: 'uuid' }) }),
  payorCreateApplicationV1Params: t.Object({ payorId: t.String({ format: 'uuid' }) }),
  payorCreateApiKeyV1Params: t.Object({
    payorId: t.String({ format: 'uuid' }),
    applicationId: t.String({ format: 'uuid' }),
  }),
  payorGetBrandingParams: t.Object({ payorId: t.String({ format: 'uuid' }) }),
  payorAddPayorLogoV1Params: t.Object({ payorId: t.String({ format: 'uuid' }) }),
  payorAddPayorLogoV1Body: t.Form({ logo: t.Optional(t.File()) }),
  payorEmailOptOutParams: t.Object({ payorId: t.String({ format: 'uuid' }) }),
  setNotificationsRequestParams: t.Object({ sourceAccountId: t.String({ format: 'uuid' }) }),
  validateAccessTokenHeaders: t.Object({ authorization: t.Optional(t.String()) }),
  listWebhooksV1Query: t.Object({
    page: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: 1 }),
    ),
    pageSize: t.Optional(t.Integer({ format: 'int32', minimum: 1, maximum: 100, default: 25 })),
    payorId: t.String({ format: 'uuid' }),
  }),
  getWebhookV1Params: t.Object({ webhookId: t.String({ format: 'uuid' }) }),
  updateWebhookV1Params: t.Object({ webhookId: t.String({ format: 'uuid' }) }),
  pingWebhookV1Params: t.Object({ webhookId: t.String({ format: 'uuid' }) }),
} as const

export type V1Model = { [k in keyof typeof V1Model]: UnwrapSchema<(typeof V1Model)[k]> }
