import { t, type UnwrapSchema } from 'elysia'

export const AppWebhooksModel = {
  getAppWebhooks202609AppIdSettingsGetAllParams: t.Object({
    appId: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, example: null }),
  }),
  putAppWebhooks202609AppIdSettingsConfigureParams: t.Object({
    appId: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, example: null }),
  }),
  deleteAppWebhooks202609AppIdSettingsClearParams: t.Object({
    appId: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, example: null }),
  }),
  getAppWebhooks202609AppIdSubscriptionsGetAllParams: t.Object({
    appId: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, example: null }),
  }),
  postAppWebhooks202609AppIdSubscriptionsCreateParams: t.Object({
    appId: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, example: null }),
  }),
  postAppWebhooks202609AppIdSubscriptionsBatchUpdateUpdateBatchParams: t.Object({
    appId: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, example: null }),
  }),
  getAppWebhooks202609AppIdSubscriptionsSubscriptionIdGetByIdParams: t.Object({
    appId: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, example: null }),
    subscriptionId: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      example: null,
    }),
  }),
  deleteAppWebhooks202609AppIdSubscriptionsSubscriptionIdArchiveParams: t.Object({
    appId: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, example: null }),
    subscriptionId: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      example: null,
    }),
  }),
  patchAppWebhooks202609AppIdSubscriptionsSubscriptionIdUpdateParams: t.Object({
    appId: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, example: null }),
    subscriptionId: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      example: null,
    }),
  }),
} as const

export type AppWebhooksModel = {
  [k in keyof typeof AppWebhooksModel]: UnwrapSchema<(typeof AppWebhooksModel)[k]>
}
