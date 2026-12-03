import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
    }),
  ),
  validator('json', GoogleMapsPlayablelocationsV3LogImpressionsRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
