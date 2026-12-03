import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
    v.partial(
      v.object({
        '$.xgafv': v.picklist(['1', '2']),
        access_token: v.string(),
        alt: v.picklist(['json', 'media', 'proto']),
        callback: v.string(),
        fields: v.string(),
        key: v.string(),
        oauth_token: v.string(),
        prettyPrint: v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        quotaUser: v.string(),
        upload_protocol: v.string(),
        uploadType: v.string(),
      }),
    ),
  ),
  validator('json', GoogleMapsPlayablelocationsV3LogImpressionsRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
