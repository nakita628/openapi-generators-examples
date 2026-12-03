import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  ReturnaddressCustomBatchRequestSchema,
  ReturnaddressCustomBatchResponseSchema,
} from '../components'

export const returnaddressHandler = new Hono().post(
  '/returnaddress/batch',
  describeRoute({
    description: 'Batches multiple return address related calls in a single request.',
    operationId: 'content.returnaddress.custombatch',
    responses: {
      '200': {
        content: {
          'application/json': { schema: resolver(ReturnaddressCustomBatchResponseSchema) },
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
    tags: ['returnaddress'],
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
  validator('json', ReturnaddressCustomBatchRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
