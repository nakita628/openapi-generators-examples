import { t, type UnwrapSchema } from 'elysia'

export const CrmModel = {
  getCrmExtensionsCalling202609AppIdSettingsGetParams: t.Object({
    appId: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, example: null }),
  }),
  postCrmExtensionsCalling202609AppIdSettingsCreateParams: t.Object({
    appId: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, example: null }),
  }),
  deleteCrmExtensionsCalling202609AppIdSettingsRemoveParams: t.Object({
    appId: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, example: null }),
  }),
  patchCrmExtensionsCalling202609AppIdSettingsUpdateParams: t.Object({
    appId: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, example: null }),
  }),
  getCrmExtensionsCalling202609AppIdSettingsChannelConnectionGetParams: t.Object({
    appId: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, example: null }),
  }),
  postCrmExtensionsCalling202609AppIdSettingsChannelConnectionCreateParams: t.Object({
    appId: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, example: null }),
  }),
  deleteCrmExtensionsCalling202609AppIdSettingsChannelConnectionRemoveParams: t.Object({
    appId: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, example: null }),
  }),
  patchCrmExtensionsCalling202609AppIdSettingsChannelConnectionUpdateParams: t.Object({
    appId: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, example: null }),
  }),
  getCrmExtensionsCalling202609AppIdSettingsRecordingGetParams: t.Object({
    appId: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, example: null }),
  }),
  postCrmExtensionsCalling202609AppIdSettingsRecordingCreateParams: t.Object({
    appId: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, example: null }),
  }),
  patchCrmExtensionsCalling202609AppIdSettingsRecordingUpdateParams: t.Object({
    appId: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, example: null }),
  }),
} as const

export type CrmModel = { [k in keyof typeof CrmModel]: UnwrapSchema<(typeof CrmModel)[k]> }
