import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import { TerrainTileSchema } from '../components'

export const v1Handler = new Hono().get(
  '/v1/:name',
  describeRoute({
    description: 'Gets a terrain tile by its tile resource name.',
    operationId: 'vectortile.terraintiles.get',
    responses: {
      '200': {
        content: { 'application/json': { schema: resolver(TerrainTileSchema) } },
        description: 'Successful response',
      },
    },
    tags: ['terraintiles'],
  }),
  validator('param', type({ name: 'string' })),
  validator(
    'query',
    type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'altitudePrecisionCentimeters?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'clientInfo.apiClient?': 'string',
      'clientInfo.applicationId?': 'string',
      'clientInfo.applicationVersion?': 'string',
      'clientInfo.deviceModel?': 'string',
      'clientInfo.operatingSystem?': 'string',
      'clientInfo.platform?':
        "'PLATFORM_UNSPECIFIED' | 'EDITOR' | 'MAC_OS' | 'WINDOWS' | 'LINUX' | 'ANDROID' | 'IOS' | 'WEB_GL'",
      'clientInfo.userId?': 'string',
      'maxElevationResolutionCells?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'minElevationResolutionCells?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'terrainFormats?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type("'TERRAIN_FORMAT_UNKNOWN' | 'FIRST_DERIVATIVE' | 'SECOND_DERIVATIVE'").array(),
      ),
      'enableModeledVolumes?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      'enablePoliticalFeatures?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      'enablePrivateRoads?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'enableUnclippedBuildings?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      'languageCode?': 'string',
      'regionCode?': 'string',
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
