import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
  validator('json', GoogleIdentityStsV1betaExchangeTokenRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
