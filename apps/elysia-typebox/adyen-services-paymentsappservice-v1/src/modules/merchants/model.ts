import { t, type UnwrapSchema } from 'elysia'

export const MerchantsModel = {
  postMerchantsMerchantIdGeneratePaymentsAppBoardingTokenParams: t.Object({
    merchantId: t.String({ minLength: 1 }),
  }),
  getMerchantsMerchantIdPaymentsAppsParams: t.Object({ merchantId: t.String({ minLength: 1 }) }),
  getMerchantsMerchantIdPaymentsAppsQuery: t.Object({
    statuses: t.Optional(t.String()),
    limit: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 100, default: 10 }),
    ),
    offset: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991, default: 0 })),
  }),
  postMerchantsMerchantIdPaymentsAppsInstallationIdRevokeParams: t.Object({
    merchantId: t.String({ minLength: 1 }),
    installationId: t.String({ minLength: 1 }),
  }),
  postMerchantsMerchantIdStoresStoreIdGeneratePaymentsAppBoardingTokenParams: t.Object({
    merchantId: t.String({ minLength: 1 }),
    storeId: t.String({ minLength: 1 }),
  }),
  getMerchantsMerchantIdStoresStoreIdPaymentsAppsParams: t.Object({
    merchantId: t.String({ minLength: 1 }),
    storeId: t.String({ minLength: 1 }),
  }),
  getMerchantsMerchantIdStoresStoreIdPaymentsAppsQuery: t.Object({
    statuses: t.Optional(t.String()),
    limit: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 100, default: 10 }),
    ),
    offset: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991, default: 0 })),
  }),
} as const

export type MerchantsModel = {
  [k in keyof typeof MerchantsModel]: UnwrapSchema<(typeof MerchantsModel)[k]>
}
