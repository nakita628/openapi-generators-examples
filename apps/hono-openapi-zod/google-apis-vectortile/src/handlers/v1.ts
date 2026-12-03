import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
  validator('param', z.object({ name: z.string() })),
  validator(
    'query',
    z.object({
      '$.xgafv': z.enum(['1', '2']).exactOptional(),
      access_token: z.string().exactOptional(),
      alt: z.enum(['json', 'media', 'proto']).exactOptional(),
      callback: z.string().exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      upload_protocol: z.string().exactOptional(),
      uploadType: z.string().exactOptional(),
      altitudePrecisionCentimeters: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      'clientInfo.apiClient': z.string().exactOptional(),
      'clientInfo.applicationId': z.string().exactOptional(),
      'clientInfo.applicationVersion': z.string().exactOptional(),
      'clientInfo.deviceModel': z.string().exactOptional(),
      'clientInfo.operatingSystem': z.string().exactOptional(),
      'clientInfo.platform': z
        .enum([
          'PLATFORM_UNSPECIFIED',
          'EDITOR',
          'MAC_OS',
          'WINDOWS',
          'LINUX',
          'ANDROID',
          'IOS',
          'WEB_GL',
        ])
        .exactOptional(),
      'clientInfo.userId': z.string().exactOptional(),
      maxElevationResolutionCells: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      minElevationResolutionCells: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      terrainFormats: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.enum(['TERRAIN_FORMAT_UNKNOWN', 'FIRST_DERIVATIVE', 'SECOND_DERIVATIVE'])),
        )
        .exactOptional(),
      enableModeledVolumes: z.stringbool().exactOptional(),
      enablePoliticalFeatures: z.stringbool().exactOptional(),
      enablePrivateRoads: z.stringbool().exactOptional(),
      enableUnclippedBuildings: z.stringbool().exactOptional(),
      languageCode: z.string().exactOptional(),
      regionCode: z.string().exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
