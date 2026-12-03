import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  AccountstatusesCustomBatchRequestSchema,
  AccountstatusesCustomBatchResponseSchema,
} from '../components'

export const accountstatusesHandler = new Hono().post(
  '/accountstatuses/batch',
  describeRoute({
    description: 'Retrieves multiple Merchant Center account statuses in a single request.',
    operationId: 'content.accountstatuses.custombatch',
    responses: {
      '200': {
        content: {
          'application/json': { schema: resolver(AccountstatusesCustomBatchResponseSchema) },
        },
        description: 'Successful response',
      },
    },
    security: [
      {
        Oauth2: ['https://www.googleapis.com/auth/content'],
        Oauth2c: ['https://www.googleapis.com/auth/content'],
      },
    ],
    tags: ['accountstatuses'],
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
  validator('json', AccountstatusesCustomBatchRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
