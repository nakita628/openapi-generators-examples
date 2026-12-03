import { t, type UnwrapSchema } from 'elysia'

export const MerchantsModel = {
  getMerchantsMerchantAccountConnectedDevicesParams: t.Object({ merchantAccount: t.String() }),
  getMerchantsMerchantAccountConnectedDevicesQuery: t.Object({ store: t.Optional(t.String()) }),
  postMerchantsMerchantAccountDevicesDeviceIdAsyncParams: t.Object({
    merchantAccount: t.String(),
    deviceId: t.String(),
  }),
  postMerchantsMerchantAccountDevicesDeviceIdAsyncBody: t.String(),
  postMerchantsMerchantAccountDevicesDeviceIdAsyncResponse200: t.String(),
  getMerchantsMerchantAccountDevicesDeviceIdStatusParams: t.Object({
    merchantAccount: t.String(),
    deviceId: t.String(),
  }),
  postMerchantsMerchantAccountDevicesDeviceIdSyncParams: t.Object({
    merchantAccount: t.String(),
    deviceId: t.String(),
  }),
  postMerchantsMerchantAccountDevicesDeviceIdSyncBody: t.String(),
  postMerchantsMerchantAccountDevicesDeviceIdSyncResponse200: t.String(),
} as const

export type MerchantsModel = {
  [k in keyof typeof MerchantsModel]: UnwrapSchema<(typeof MerchantsModel)[k]>
}
