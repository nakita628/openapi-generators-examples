import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  GoogleMapsPlayablelocationsV3LogImpressionsRequestSchema,
  GoogleMapsPlayablelocationsV3LogImpressionsResponseSchema,
} from '../components'

export const v3LogImpressionsHandler = new Hono().post(
  '/v3:logImpressions',
  describeRoute({
    description:
      'Logs new events when playable locations are displayed, and when they are interacted with. Impressions are not partially saved; either all impressions are saved and this request succeeds, or no impressions are saved, and this request fails.',
    operationId: 'playablelocations.logImpressions',
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(GoogleMapsPlayablelocationsV3LogImpressionsResponseSchema),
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
  validator('json', GoogleMapsPlayablelocationsV3LogImpressionsRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
