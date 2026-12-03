import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  DecodeIntegrityTokenRequestSchema,
  DecodeIntegrityTokenResponseSchema,
} from '../components'

export const v1Handler = new Hono().post(
  '/v1/:packageName:decodeIntegrityToken',
  describeRoute({
    description: 'Decodes the integrity token and returns the token payload.',
    operationId: 'playintegrity.decodeIntegrityToken',
    responses: {
      '200': {
        content: { 'application/json': { schema: resolver(DecodeIntegrityTokenResponseSchema) } },
        description: 'Successful response',
      },
    },
    security: [
      {
        Oauth2: ['https://www.googleapis.com/auth/playintegrity'],
        Oauth2c: ['https://www.googleapis.com/auth/playintegrity'],
      },
    ],
    tags: ['v1'],
  }),
  validator('param', z.object({ packageName: z.string() })),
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
  validator('json', DecodeIntegrityTokenRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
