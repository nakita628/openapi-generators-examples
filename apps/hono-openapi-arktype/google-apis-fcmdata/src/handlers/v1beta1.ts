import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import { GoogleFirebaseFcmDataV1beta1ListAndroidDeliveryDataResponseSchema } from '../components'

export const v1beta1Handler = new Hono().get(
  '/v1beta1/:parent/deliveryData',
  describeRoute({
    description: 'List aggregate delivery data for the given Android application.',
    operationId: 'fcmdata.projects.androidApps.deliveryData.list',
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(GoogleFirebaseFcmDataV1beta1ListAndroidDeliveryDataResponseSchema),
          },
        },
        description: 'Successful response',
      },
    },
    security: [
      {
        Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
        Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
      },
    ],
    tags: ['projects'],
  }),
  validator('param', type({ parent: 'string' })),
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
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': 'string',
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
