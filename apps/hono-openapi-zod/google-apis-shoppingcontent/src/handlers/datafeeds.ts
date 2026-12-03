import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  DatafeedsCustomBatchRequestSchema,
  DatafeedsCustomBatchResponseSchema,
} from '../components'

export const datafeedsHandler = new Hono().post(
  '/datafeeds/batch',
  describeRoute({
    description:
      'Deletes, fetches, gets, inserts and updates multiple datafeeds in a single request.',
    operationId: 'content.datafeeds.custombatch',
    responses: {
      '200': {
        content: { 'application/json': { schema: resolver(DatafeedsCustomBatchResponseSchema) } },
        description: 'Successful response',
      },
    },
    security: [
      {
        Oauth2: ['https://www.googleapis.com/auth/content'],
        Oauth2c: ['https://www.googleapis.com/auth/content'],
      },
    ],
    tags: ['datafeeds'],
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
      dryRun: z.stringbool().exactOptional(),
    }),
  ),
  validator('json', DatafeedsCustomBatchRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
