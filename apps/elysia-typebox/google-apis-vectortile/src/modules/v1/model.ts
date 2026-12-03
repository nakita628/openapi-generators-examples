import { t, type UnwrapSchema } from 'elysia'

export const V1Model = {
  vectortileTerraintilesGetParams: t.Object({ name: t.String() }),
  vectortileTerraintilesGetQuery: t.Object({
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
    altitudePrecisionCentimeters: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    'clientInfo.apiClient': t.Optional(t.String()),
    'clientInfo.applicationId': t.Optional(t.String()),
    'clientInfo.applicationVersion': t.Optional(t.String()),
    'clientInfo.deviceModel': t.Optional(t.String()),
    'clientInfo.operatingSystem': t.Optional(t.String()),
    'clientInfo.platform': t.Optional(
      t.UnionEnum(
        [
          'PLATFORM_UNSPECIFIED',
          'EDITOR',
          'MAC_OS',
          'WINDOWS',
          'LINUX',
          'ANDROID',
          'IOS',
          'WEB_GL',
        ],
        { default: undefined },
      ),
    ),
    'clientInfo.userId': t.Optional(t.String()),
    maxElevationResolutionCells: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    minElevationResolutionCells: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    terrainFormats: t.Optional(
      t.Array(
        t.UnionEnum(['TERRAIN_FORMAT_UNKNOWN', 'FIRST_DERIVATIVE', 'SECOND_DERIVATIVE'], {
          default: undefined,
        }),
      ),
    ),
    enableModeledVolumes: t.Optional(t.Boolean()),
    enablePoliticalFeatures: t.Optional(t.Boolean()),
    enablePrivateRoads: t.Optional(t.Boolean()),
    enableUnclippedBuildings: t.Optional(t.Boolean()),
    languageCode: t.Optional(t.String()),
    regionCode: t.Optional(t.String()),
  }),
} as const

export type V1Model = { [k in keyof typeof V1Model]: UnwrapSchema<(typeof V1Model)[k]> }
