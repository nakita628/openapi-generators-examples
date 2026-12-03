import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { TerrainTileSchema } from '../components'

const t = initTRPC.create()

export const v1Router = t.router({
  getV1Name: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        name: 'string',
        'altitudePrecisionCentimeters?': 'number.integer',
        'clientInfo.apiClient?': 'string',
        'clientInfo.applicationId?': 'string',
        'clientInfo.applicationVersion?': 'string',
        'clientInfo.deviceModel?': 'string',
        'clientInfo.operatingSystem?': 'string',
        'clientInfo.platform?':
          "'PLATFORM_UNSPECIFIED' | 'EDITOR' | 'MAC_OS' | 'WINDOWS' | 'LINUX' | 'ANDROID' | 'IOS' | 'WEB_GL'",
        'clientInfo.userId?': 'string',
        'maxElevationResolutionCells?': 'number.integer',
        'minElevationResolutionCells?': 'number.integer',
        'terrainFormats?': type(
          "'TERRAIN_FORMAT_UNKNOWN' | 'FIRST_DERIVATIVE' | 'SECOND_DERIVATIVE'",
        ).array(),
        'enableModeledVolumes?': 'boolean',
        'enablePoliticalFeatures?': 'boolean',
        'enablePrivateRoads?': 'boolean',
        'enableUnclippedBuildings?': 'boolean',
        'languageCode?': 'string',
        'regionCode?': 'string',
      }),
    )
    .output(TerrainTileSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
