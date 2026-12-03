import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
  validator('param', v.object({ packageName: v.string() })),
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
  validator('json', DecodeIntegrityTokenRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
