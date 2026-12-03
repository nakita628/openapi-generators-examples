import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
  validator('param', type({ packageName: 'string' })),
  validator(
    'query',
    type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    }),
  ),
  validator('json', DecodeIntegrityTokenRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
