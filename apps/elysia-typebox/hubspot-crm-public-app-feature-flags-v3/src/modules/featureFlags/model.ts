import { t, type UnwrapSchema } from 'elysia'

export const FeatureFlagsModel = {
  getFeatureFlags202609AppIdFlagsAllFeatureFlagsV3AppIdFlagsAllParams: t.Object({
    appId: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, example: null }),
  }),
  getFeatureFlags202609AppIdFlagsFlagNameParams: t.Object({
    appId: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, example: null }),
    flagName: t.String({ example: null }),
  }),
  putFeatureFlags202609AppIdFlagsFlagNameParams: t.Object({
    appId: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, example: null }),
    flagName: t.String({ example: null }),
  }),
  deleteFeatureFlags202609AppIdFlagsFlagNameParams: t.Object({
    appId: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, example: null }),
    flagName: t.String({ example: null }),
  }),
  getFeatureFlags202609AppIdFlagsFlagNamePortalsParams: t.Object({
    appId: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, example: null }),
    flagName: t.String({ example: null }),
  }),
  getFeatureFlags202609AppIdFlagsFlagNamePortalsQuery: t.Object({
    limit: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, example: null }),
    ),
    startPortalId: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, example: null }),
    ),
  }),
  postFeatureFlags202609AppIdFlagsFlagNamePortalsBatchDeleteParams: t.Object({
    appId: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, example: null }),
    flagName: t.String({ example: null }),
  }),
  postFeatureFlags202609AppIdFlagsFlagNamePortalsBatchUpsertParams: t.Object({
    appId: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, example: null }),
    flagName: t.String({ example: null }),
  }),
  getFeatureFlags202609AppIdFlagsFlagNamePortalsPortalIdParams: t.Object({
    appId: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, example: null }),
    flagName: t.String({ example: null }),
    portalId: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      example: null,
    }),
  }),
  putFeatureFlags202609AppIdFlagsFlagNamePortalsPortalIdParams: t.Object({
    appId: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, example: null }),
    flagName: t.String({ example: null }),
    portalId: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      example: null,
    }),
  }),
  deleteFeatureFlags202609AppIdFlagsFlagNamePortalsPortalIdParams: t.Object({
    appId: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, example: null }),
    flagName: t.String({ example: null }),
    portalId: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      example: null,
    }),
  }),
} as const

export type FeatureFlagsModel = {
  [k in keyof typeof FeatureFlagsModel]: UnwrapSchema<(typeof FeatureFlagsModel)[k]>
}
