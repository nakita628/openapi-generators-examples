import { t, type UnwrapSchema } from 'elysia'

export const V1Model = {
  resourcesettingsProjectsSettingsGetParams: t.Object({ parent: t.String() }),
  resourcesettingsProjectsSettingsGetQuery: t.Object({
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
      t.UnionEnum(
        [
          'SETTING_VIEW_UNSPECIFIED',
          'SETTING_VIEW_BASIC',
          'SETTING_VIEW_EFFECTIVE_VALUE',
          'SETTING_VIEW_LOCAL_VALUE',
        ],
        { default: undefined },
      ),
    ),
  }),
  resourcesettingsProjectsSettingsPatchParams: t.Object({ parent: t.String() }),
  resourcesettingsProjectsSettingsPatchQuery: t.Object({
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
  resourcesettingsProjectsSettingsListParams: t.Object({ parent: t.String() }),
  resourcesettingsProjectsSettingsListQuery: t.Object({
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
      t.UnionEnum(
        [
          'SETTING_VIEW_UNSPECIFIED',
          'SETTING_VIEW_BASIC',
          'SETTING_VIEW_EFFECTIVE_VALUE',
          'SETTING_VIEW_LOCAL_VALUE',
        ],
        { default: undefined },
      ),
    ),
  }),
} as const

export type V1Model = { [k in keyof typeof V1Model]: UnwrapSchema<(typeof V1Model)[k]> }
