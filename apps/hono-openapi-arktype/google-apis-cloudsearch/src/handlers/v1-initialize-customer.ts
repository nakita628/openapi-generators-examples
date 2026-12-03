import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import { InitializeCustomerRequestSchema, OperationSchema } from '../components'

export const v1InitializeCustomerHandler = new Hono().post(
  '/v1:initializeCustomer',
  describeRoute({
    description:
      'Enables `third party` support in Google Cloud Search. **Note:** This API requires an admin account to execute.',
    operationId: 'cloudsearch.initializeCustomer',
    responses: {
      '200': {
        content: { 'application/json': { schema: resolver(OperationSchema) } },
        description: 'Successful response',
      },
    },
    security: [
      {
        Oauth2: ['https://www.googleapis.com/auth/cloud_search'],
        Oauth2c: ['https://www.googleapis.com/auth/cloud_search'],
      },
      {
        Oauth2: ['https://www.googleapis.com/auth/cloud_search.settings'],
        Oauth2c: ['https://www.googleapis.com/auth/cloud_search.settings'],
      },
      {
        Oauth2: ['https://www.googleapis.com/auth/cloud_search.settings.indexing'],
        Oauth2c: ['https://www.googleapis.com/auth/cloud_search.settings.indexing'],
      },
    ],
    tags: ['v1'],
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
  validator('json', InitializeCustomerRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
