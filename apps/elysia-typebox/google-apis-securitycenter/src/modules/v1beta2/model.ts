import { t, type UnwrapSchema } from 'elysia'

export const V1beta2Model = {
  securitycenterProjectsLocationsClustersGetContainerThreatDetectionSettingsParams: t.Object({
    name: t.String(),
  }),
  securitycenterProjectsLocationsClustersGetContainerThreatDetectionSettingsQuery: t.Object({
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
  securitycenterProjectsLocationsClustersUpdateContainerThreatDetectionSettingsParams: t.Object({
    name: t.String(),
  }),
  securitycenterProjectsLocationsClustersUpdateContainerThreatDetectionSettingsQuery: t.Object({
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
    updateMask: t.Optional(t.String()),
  }),
} as const

export type V1beta2Model = {
  [k in keyof typeof V1beta2Model]: UnwrapSchema<(typeof V1beta2Model)[k]>
}
