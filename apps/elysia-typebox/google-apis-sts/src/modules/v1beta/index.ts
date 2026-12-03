import { Elysia } from 'elysia'
import {
  GoogleIdentityStsV1betaExchangeTokenRequestSchema,
  GoogleIdentityStsV1betaExchangeTokenResponseSchema,
} from '../../components/schemas'
import { V1betaModel } from './model'

export const v1beta = new Elysia()
  .model({
    GoogleIdentityStsV1betaExchangeTokenRequest: GoogleIdentityStsV1betaExchangeTokenRequestSchema,
    GoogleIdentityStsV1betaExchangeTokenResponse:
      GoogleIdentityStsV1betaExchangeTokenResponseSchema,
  })
  .post('/v1beta/token', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: V1betaModel.stsTokenQuery,
    body: 'GoogleIdentityStsV1betaExchangeTokenRequest',
    response: { 200: 'GoogleIdentityStsV1betaExchangeTokenResponse' },
    detail: {
      tags: ['v1beta'],
      description:
        'Exchanges a credential for a Google OAuth 2.0 access token. The token asserts an external identity within a workload identity pool, or it applies a Credential Access Boundary to a Google access token. When you call this method, do not send the `Authorization` HTTP header in the request. This method does not require the `Authorization` header, and using the header can cause the request to fail.',
      operationId: 'sts.token',
    },
  })
