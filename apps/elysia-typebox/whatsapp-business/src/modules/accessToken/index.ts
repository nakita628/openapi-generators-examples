import { Elysia } from 'elysia'
import {
  GraphAPIErrorSchema,
  WhatsAppBusinessSolutionAccessTokenSchema,
} from '../../components/schemas'
import { AccessTokenModel } from './model'

export const accessToken = new Elysia()
  .model({
    GraphAPIError: GraphAPIErrorSchema,
    WhatsAppBusinessSolutionAccessToken: WhatsAppBusinessSolutionAccessTokenSchema,
  })
  .get('/:Version/:Solution-ID/access_token', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: AccessTokenModel.getSolutionAccessTokenParams,
    query: AccessTokenModel.getSolutionAccessTokenQuery,
    headers: AccessTokenModel.getSolutionAccessTokenHeaders,
    response: {
      200: 'WhatsAppBusinessSolutionAccessToken',
      400: 'GraphAPIError',
      401: 'GraphAPIError',
      403: 'GraphAPIError',
      404: 'GraphAPIError',
      422: 'GraphAPIError',
      429: 'GraphAPIError',
      500: 'GraphAPIError',
    },
    detail: {
      tags: ['Multi-Partner Solutions'],
      summary: 'Get Multi-Partner Solution Access Token',
      description:
        'Retrieve a granular BISU access token for accessing customer business resources through the Multi-Partner Solution. The token provides secure, scoped access to WhatsApp Business Accounts that have been shared with the solution.\n\n\n**Use Cases:**\n- Obtain secure access tokens for partner applications to access customer business resources\n- Enable multi-tenant partner architectures with dedicated tokens per customer business\n- Support secure API operations on shared WhatsApp Business Accounts\n- Implement proper security boundaries between different customer businesses\n\n\n**Rate Limiting:**\nStandard Graph API rate limits apply. Use appropriate retry logic with exponential backoff.\n\n\n**Token Management:**\nAccess tokens are time-limited and should be refreshed before expiration. Store tokens securely and implement proper token rotation strategies.\n',
      operationId: 'getSolutionAccessToken',
      security: [{ bearerAuth: [] }],
    },
  })
