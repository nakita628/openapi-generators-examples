import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
  validator('json', InitializeCustomerRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
