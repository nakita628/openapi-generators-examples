import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  GoogleMapsPlayablelocationsV3SamplePlayableLocationsRequestSchema,
  GoogleMapsPlayablelocationsV3SamplePlayableLocationsResponseSchema,
} from '../components'

export const v3SamplePlayableLocationsHandler = new Hono().post(
  '/v3:samplePlayableLocations',
  describeRoute({
    description:
      'Returns a set of playable locations that lie within a specified area, that satisfy optional filter criteria. Note: Identical `SamplePlayableLocations` requests can return different results as the state of the world changes over time.',
    operationId: 'playablelocations.samplePlayableLocations',
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(GoogleMapsPlayablelocationsV3SamplePlayableLocationsResponseSchema),
          },
        },
        description: 'Successful response',
      },
    },
    tags: ['v3'],
  }),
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
    }),
  ),
  validator('json', GoogleMapsPlayablelocationsV3SamplePlayableLocationsRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
