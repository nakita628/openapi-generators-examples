import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  GoogleIdentityStsV1betaExchangeTokenRequestSchema,
  GoogleIdentityStsV1betaExchangeTokenResponseSchema,
} from '../components'

export const v1betaHandler = new Hono().post(
  '/v1beta/token',
  describeRoute({
    description:
      'Exchanges a credential for a Google OAuth 2.0 access token. The token asserts an external identity within a workload identity pool, or it applies a Credential Access Boundary to a Google access token. When you call this method, do not send the `Authorization` HTTP header in the request. This method does not require the `Authorization` header, and using the header can cause the request to fail.',
    operationId: 'sts.token',
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(GoogleIdentityStsV1betaExchangeTokenResponseSchema),
          },
        },
        description: 'Successful response',
      },
    },
    tags: ['v1beta'],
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
  validator('json', GoogleIdentityStsV1betaExchangeTokenRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
