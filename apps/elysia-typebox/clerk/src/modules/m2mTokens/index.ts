import { Elysia } from 'elysia'
import { M2mTokensModel } from './model'

export const m2mTokens = new Elysia()
  .get('/m2m_tokens', ({ query }) => { throw new Error('Not implemented') }, {
    query: M2mTokensModel.getM2MTokensQuery,
    response: {
      200: M2mTokensModel.getM2MTokensResponse200,
      400: M2mTokensModel.getM2MTokensResponse400,
      403: M2mTokensModel.getM2MTokensResponse403,
      404: M2mTokensModel.getM2MTokensResponse404,
    },
    detail: {
      tags: ['M2M Tokens'],
      summary: 'Get M2M Tokens',
      description:
        'Fetches M2M tokens for a specific machine.\n\nOnly tokens created with the opaque token format are returned by this endpoint. JWT-format M2M tokens are stateless and are not stored.\n\nThis endpoint can be authenticated by either a Machine Secret Key or by a Clerk Secret Key.\n\n- When fetching M2M tokens with a Machine Secret Key, only tokens associated with the authenticated machine can be retrieved.\n- When fetching M2M tokens with a Clerk Secret Key, tokens for any machine in the instance can be retrieved.',
      operationId: 'getM2MTokens',
    },
  })
  .post('/m2m_tokens', ({ body }) => { throw new Error('Not implemented') }, {
    body: M2mTokensModel.createM2MTokenBody,
    response: {
      201: M2mTokensModel.createM2MTokenResponse201,
      400: M2mTokensModel.createM2MTokenResponse400,
      409: M2mTokensModel.createM2MTokenResponse409,
    },
    detail: {
      tags: ['M2M Tokens'],
      summary: 'Create a M2M Token',
      description: 'Creates a new M2M Token. Must be authenticated via a Machine Secret Key.',
      operationId: 'createM2MToken',
    },
  })
  .post('/m2m_tokens/:m2m_token_id/revoke', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: M2mTokensModel.revokeM2MTokenParams,
    body: M2mTokensModel.revokeM2MTokenBody,
    response: {
      200: M2mTokensModel.revokeM2MTokenResponse200,
      400: M2mTokensModel.revokeM2MTokenResponse400,
      404: M2mTokensModel.revokeM2MTokenResponse404,
    },
    detail: {
      tags: ['M2M Tokens'],
      summary: 'Revoke a M2M Token',
      description:
        'Revokes a M2M Token.\n\nThis endpoint only revokes stored opaque-format M2M tokens. JWT-format M2M tokens are stateless and cannot be revoked.\n\nThis endpoint can be authenticated by either a Machine Secret Key or by a Clerk Secret Key.\n\n- When revoking a M2M Token with a Machine Secret Key, the token must managed by the Machine associated with the Machine Secret Key.\n- When revoking a M2M Token with a Clerk Secret Key, any token on the Instance can be revoked.',
      operationId: 'revokeM2MToken',
    },
  })
  .post('/m2m_tokens/verify', ({ body }) => { throw new Error('Not implemented') }, {
    body: M2mTokensModel.verifyM2MTokenBody,
    response: {
      200: M2mTokensModel.verifyM2MTokenResponse200,
      400: M2mTokensModel.verifyM2MTokenResponse400,
      404: M2mTokensModel.verifyM2MTokenResponse404,
    },
    detail: {
      tags: ['M2M Tokens'],
      summary: 'Verify a M2M Token',
      description:
        'Verifies a M2M Token.\n\nThis endpoint can be authenticated by either a Machine Secret Key or by a Clerk Secret Key.\n\n- When verifying a M2M Token with a Machine Secret Key, the token must be granted access to the Machine associated with the Machine Secret Key.\n- When verifying a M2M Token with a Clerk Secret Key, any token on the Instance can be verified.',
      operationId: 'verifyM2MToken',
    },
  })
