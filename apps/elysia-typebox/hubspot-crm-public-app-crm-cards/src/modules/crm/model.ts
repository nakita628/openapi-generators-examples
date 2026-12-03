import { t, type UnwrapSchema } from 'elysia'

export const CrmModel = {
  getCrmExtensionsCardsDev202609AppIdGetAllParams: t.Object({
    appId: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, example: null }),
  }),
  postCrmExtensionsCardsDev202609AppIdCreateParams: t.Object({
    appId: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, example: null }),
  }),
  postCrmExtensionsCardsDev202609AppIdViewsMigrateCrmV3ExtensionsCardsDevAppIdViewsMigrateParams:
    t.Object({
      appId: t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: null,
      }),
    }),
  getCrmExtensionsCardsDev202609AppIdCardIdGetByIdParams: t.Object({
    appId: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, example: null }),
    cardId: t.String({ example: null }),
  }),
  deleteCrmExtensionsCardsDev202609AppIdCardIdArchiveParams: t.Object({
    appId: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, example: null }),
    cardId: t.String({ example: null }),
  }),
  patchCrmExtensionsCardsDev202609AppIdCardIdUpdateParams: t.Object({
    appId: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, example: null }),
    cardId: t.String({ example: null }),
  }),
} as const

export type CrmModel = { [k in keyof typeof CrmModel]: UnwrapSchema<(typeof CrmModel)[k]> }
