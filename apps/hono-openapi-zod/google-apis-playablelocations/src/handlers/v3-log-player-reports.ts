import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  GoogleMapsPlayablelocationsV3LogPlayerReportsRequestSchema,
  GoogleMapsPlayablelocationsV3LogPlayerReportsResponseSchema,
} from '../components'

export const v3LogPlayerReportsHandler = new Hono().post(
  '/v3:logPlayerReports',
  describeRoute({
    description:
      'Logs bad playable location reports submitted by players. Reports are not partially saved; either all reports are saved and this request succeeds, or no reports are saved, and this request fails.',
    operationId: 'playablelocations.logPlayerReports',
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(GoogleMapsPlayablelocationsV3LogPlayerReportsResponseSchema),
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
  validator('json', GoogleMapsPlayablelocationsV3LogPlayerReportsRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
