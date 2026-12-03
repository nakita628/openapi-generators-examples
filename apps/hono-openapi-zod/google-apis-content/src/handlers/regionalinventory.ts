import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  RegionalinventoryCustomBatchRequestSchema,
  RegionalinventoryCustomBatchResponseSchema,
} from '../components'

export const regionalinventoryHandler = new Hono().post(
  '/regionalinventory/batch',
  describeRoute({
    description: 'Updates regional inventory for multiple products or regions in a single request.',
    operationId: 'content.regionalinventory.custombatch',
    responses: {
      '200': {
        content: {
          'application/json': { schema: resolver(RegionalinventoryCustomBatchResponseSchema) },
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
    tags: ['regionalinventory'],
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
  validator('json', RegionalinventoryCustomBatchRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
