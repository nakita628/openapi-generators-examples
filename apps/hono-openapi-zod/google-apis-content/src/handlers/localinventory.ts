import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  LocalinventoryCustomBatchRequestSchema,
  LocalinventoryCustomBatchResponseSchema,
} from '../components'

export const localinventoryHandler = new Hono().post(
  '/localinventory/batch',
  describeRoute({
    description: 'Updates local inventory for multiple products or stores in a single request.',
    operationId: 'content.localinventory.custombatch',
    responses: {
      '200': {
        content: {
          'application/json': { schema: resolver(LocalinventoryCustomBatchResponseSchema) },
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
    tags: ['localinventory'],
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
  validator('json', LocalinventoryCustomBatchRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
