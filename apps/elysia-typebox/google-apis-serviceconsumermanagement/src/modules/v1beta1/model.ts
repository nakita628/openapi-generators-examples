import { t, type UnwrapSchema } from 'elysia'

export const V1beta1Model = {
  serviceconsumermanagementServicesConsumerQuotaMetricsLimitsGetParams: t.Object({
    parent: t.String(),
  }),
  serviceconsumermanagementServicesConsumerQuotaMetricsLimitsGetQuery: t.Object({
    '$.xgafv': t.Optional(t.UnionEnum(['1', '2'], { default: undefined })),
    access_token: t.Optional(t.String()),
    alt: t.Optional(t.UnionEnum(['json', 'media', 'proto'], { default: undefined })),
    callback: t.Optional(t.String()),
    fields: t.Optional(t.String()),
    key: t.Optional(t.String()),
    oauth_token: t.Optional(t.String()),
    prettyPrint: t.Optional(t.Boolean()),
    quotaUser: t.Optional(t.String()),
    upload_protocol: t.Optional(t.String()),
    uploadType: t.Optional(t.String()),
    view: t.Optional(
      t.UnionEnum(['QUOTA_VIEW_UNSPECIFIED', 'BASIC', 'FULL'], { default: undefined }),
    ),
  }),
  serviceconsumermanagementServicesConsumerQuotaMetricsLimitsProducerOverridesDeleteParams:
    t.Object({ parent: t.String() }),
  serviceconsumermanagementServicesConsumerQuotaMetricsLimitsProducerOverridesDeleteQuery: t.Object(
    {
      '$.xgafv': t.Optional(t.UnionEnum(['1', '2'], { default: undefined })),
      access_token: t.Optional(t.String()),
      alt: t.Optional(t.UnionEnum(['json', 'media', 'proto'], { default: undefined })),
      callback: t.Optional(t.String()),
      fields: t.Optional(t.String()),
      key: t.Optional(t.String()),
      oauth_token: t.Optional(t.String()),
      prettyPrint: t.Optional(t.Boolean()),
      quotaUser: t.Optional(t.String()),
      upload_protocol: t.Optional(t.String()),
      uploadType: t.Optional(t.String()),
      force: t.Optional(t.Boolean()),
      forceOnly: t.Optional(
        t.Array(
          t.UnionEnum(
            [
              'QUOTA_SAFETY_CHECK_UNSPECIFIED',
              'LIMIT_DECREASE_BELOW_USAGE',
              'LIMIT_DECREASE_PERCENTAGE_TOO_HIGH',
            ],
            { default: undefined },
          ),
        ),
      ),
    },
  ),
  serviceconsumermanagementServicesConsumerQuotaMetricsLimitsProducerOverridesPatchParams: t.Object(
    { parent: t.String() },
  ),
  serviceconsumermanagementServicesConsumerQuotaMetricsLimitsProducerOverridesPatchQuery: t.Object({
    '$.xgafv': t.Optional(t.UnionEnum(['1', '2'], { default: undefined })),
    access_token: t.Optional(t.String()),
    alt: t.Optional(t.UnionEnum(['json', 'media', 'proto'], { default: undefined })),
    callback: t.Optional(t.String()),
    fields: t.Optional(t.String()),
    key: t.Optional(t.String()),
    oauth_token: t.Optional(t.String()),
    prettyPrint: t.Optional(t.Boolean()),
    quotaUser: t.Optional(t.String()),
    upload_protocol: t.Optional(t.String()),
    uploadType: t.Optional(t.String()),
    force: t.Optional(t.Boolean()),
    forceOnly: t.Optional(
      t.Array(
        t.UnionEnum(
          [
            'QUOTA_SAFETY_CHECK_UNSPECIFIED',
            'LIMIT_DECREASE_BELOW_USAGE',
            'LIMIT_DECREASE_PERCENTAGE_TOO_HIGH',
          ],
          { default: undefined },
        ),
      ),
    ),
    updateMask: t.Optional(t.String()),
  }),
  serviceconsumermanagementServicesConsumerQuotaMetricsListParams: t.Object({ parent: t.String() }),
  serviceconsumermanagementServicesConsumerQuotaMetricsListQuery: t.Object({
    '$.xgafv': t.Optional(t.UnionEnum(['1', '2'], { default: undefined })),
    access_token: t.Optional(t.String()),
    alt: t.Optional(t.UnionEnum(['json', 'media', 'proto'], { default: undefined })),
    callback: t.Optional(t.String()),
    fields: t.Optional(t.String()),
    key: t.Optional(t.String()),
    oauth_token: t.Optional(t.String()),
    prettyPrint: t.Optional(t.Boolean()),
    quotaUser: t.Optional(t.String()),
    upload_protocol: t.Optional(t.String()),
    uploadType: t.Optional(t.String()),
    pageSize: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    pageToken: t.Optional(t.String()),
    view: t.Optional(
      t.UnionEnum(['QUOTA_VIEW_UNSPECIFIED', 'BASIC', 'FULL'], { default: undefined }),
    ),
  }),
  serviceconsumermanagementServicesConsumerQuotaMetricsImportProducerOverridesParams: t.Object({
    parent: t.String(),
  }),
  serviceconsumermanagementServicesConsumerQuotaMetricsImportProducerOverridesQuery: t.Object({
    '$.xgafv': t.Optional(t.UnionEnum(['1', '2'], { default: undefined })),
    access_token: t.Optional(t.String()),
    alt: t.Optional(t.UnionEnum(['json', 'media', 'proto'], { default: undefined })),
    callback: t.Optional(t.String()),
    fields: t.Optional(t.String()),
    key: t.Optional(t.String()),
    oauth_token: t.Optional(t.String()),
    prettyPrint: t.Optional(t.Boolean()),
    quotaUser: t.Optional(t.String()),
    upload_protocol: t.Optional(t.String()),
    uploadType: t.Optional(t.String()),
  }),
  serviceconsumermanagementServicesConsumerQuotaMetricsLimitsProducerOverridesListParams: t.Object({
    parent: t.String(),
  }),
  serviceconsumermanagementServicesConsumerQuotaMetricsLimitsProducerOverridesListQuery: t.Object({
    '$.xgafv': t.Optional(t.UnionEnum(['1', '2'], { default: undefined })),
    access_token: t.Optional(t.String()),
    alt: t.Optional(t.UnionEnum(['json', 'media', 'proto'], { default: undefined })),
    callback: t.Optional(t.String()),
    fields: t.Optional(t.String()),
    key: t.Optional(t.String()),
    oauth_token: t.Optional(t.String()),
    prettyPrint: t.Optional(t.Boolean()),
    quotaUser: t.Optional(t.String()),
    upload_protocol: t.Optional(t.String()),
    uploadType: t.Optional(t.String()),
    pageSize: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    pageToken: t.Optional(t.String()),
  }),
  serviceconsumermanagementServicesConsumerQuotaMetricsLimitsProducerOverridesCreateParams:
    t.Object({ parent: t.String() }),
  serviceconsumermanagementServicesConsumerQuotaMetricsLimitsProducerOverridesCreateQuery: t.Object(
    {
      '$.xgafv': t.Optional(t.UnionEnum(['1', '2'], { default: undefined })),
      access_token: t.Optional(t.String()),
      alt: t.Optional(t.UnionEnum(['json', 'media', 'proto'], { default: undefined })),
      callback: t.Optional(t.String()),
      fields: t.Optional(t.String()),
      key: t.Optional(t.String()),
      oauth_token: t.Optional(t.String()),
      prettyPrint: t.Optional(t.Boolean()),
      quotaUser: t.Optional(t.String()),
      upload_protocol: t.Optional(t.String()),
      uploadType: t.Optional(t.String()),
      force: t.Optional(t.Boolean()),
      forceOnly: t.Optional(
        t.Array(
          t.UnionEnum(
            [
              'QUOTA_SAFETY_CHECK_UNSPECIFIED',
              'LIMIT_DECREASE_BELOW_USAGE',
              'LIMIT_DECREASE_PERCENTAGE_TOO_HIGH',
            ],
            { default: undefined },
          ),
        ),
      ),
    },
  ),
} as const

export type V1beta1Model = {
  [k in keyof typeof V1beta1Model]: UnwrapSchema<(typeof V1beta1Model)[k]>
}
