import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
  validator('json', GoogleMapsPlayablelocationsV3LogPlayerReportsRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
