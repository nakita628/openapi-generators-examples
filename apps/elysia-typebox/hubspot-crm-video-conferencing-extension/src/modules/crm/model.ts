import { t, type UnwrapSchema } from 'elysia'

export const CrmModel = {
  getCrmExtensionsVideoconferencing202609SettingsAppIdGetByIdParams: t.Object({
    appId: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, example: null }),
  }),
  putCrmExtensionsVideoconferencing202609SettingsAppIdReplaceParams: t.Object({
    appId: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, example: null }),
  }),
  deleteCrmExtensionsVideoconferencing202609SettingsAppIdArchiveParams: t.Object({
    appId: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, example: null }),
  }),
} as const

export type CrmModel = { [k in keyof typeof CrmModel]: UnwrapSchema<(typeof CrmModel)[k]> }
