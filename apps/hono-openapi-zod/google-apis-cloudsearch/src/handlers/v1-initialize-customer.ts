import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
  validator('json', InitializeCustomerRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
