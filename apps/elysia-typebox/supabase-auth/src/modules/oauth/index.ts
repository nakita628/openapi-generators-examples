import { Elysia, t } from 'elysia'
import { ErrorSchemaSchema, OAuthClientSchemaSchema } from '../../components/schemas'
import { OauthModel } from './model'

export const oauth = new Elysia()
  .model({ ErrorSchema: ErrorSchemaSchema, OAuthClientSchema: OAuthClientSchemaSchema })
  .post('/oauth/clients/register', ({ body }) => { throw new Error('Not implemented') }, {
    body: OauthModel.postOauthClientsRegisterBody,
    response: {
      201: 'OAuthClientSchema',
      400: 'ErrorSchema',
      429: OauthModel.postOauthClientsRegisterResponse429,
    },
    detail: {
      tags: ['oauth-server'],
      summary: 'Register a new OAuth client dynamically (public endpoint).',
      description:
        'Allows applications to register as OAuth clients with this server dynamically. This follows the OAuth 2.0 Dynamic Client Registration Protocol. Only available when OAuth server is enabled and dynamic registration is allowed (set `GOTRUE_OAUTH_SERVER_ENABLED=true` and `GOTRUE_OAUTH_SERVER_ALLOW_DYNAMIC_REGISTRATION=true` for self-hosted or enable both settings in Supabase Dashboard).\n',
      operationId: 'postOauthClientsRegister',
    },
  })
  .post('/oauth/token', ({ body }) => { throw new Error('Not implemented') }, {
    body: OauthModel.postOauthTokenBody,
    response: { 200: OauthModel.postOauthTokenResponse200, 400: 'ErrorSchema', 401: 'ErrorSchema' },
    detail: {
      tags: ['oauth-server'],
      summary: 'OAuth 2.1 Token endpoint',
      description:
        'Issues access tokens in exchange for authorization codes or refresh tokens. Supports authorization_code and refresh_token grant types. Only available when OAuth server is enabled (set `GOTRUE_OAUTH_SERVER_ENABLED=true` for self-hosted or enable in Supabase Dashboard).\n',
      operationId: 'postOauthToken',
    },
  })
  .get('/oauth/authorize', ({ query }) => { throw new Error('Not implemented') }, {
    query: OauthModel.getOauthAuthorizeQuery,
    response: { 302: t.Void(), 400: 'ErrorSchema' },
    detail: {
      tags: ['oauth-server'],
      summary: 'OAuth 2.1 Authorization endpoint',
      description:
        'Initiates the OAuth authorization code flow. Redirects users to login and authorize the requesting application. Only available when OAuth server is enabled (set `GOTRUE_OAUTH_SERVER_ENABLED=true` for self-hosted or enable in Supabase Dashboard).\n',
      operationId: 'getOauthAuthorize',
    },
  })
  .get('/oauth/authorizations/:authorization_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: OauthModel.getOauthAuthorizationsByAuthorization_idParams,
    response: {
      200: OauthModel.getOauthAuthorizationsByAuthorization_idResponse200,
      401: 'ErrorSchema',
      404: 'ErrorSchema',
    },
    detail: {
      tags: ['oauth-server'],
      summary: 'Get OAuth authorization details',
      description:
        'Retrieves details about a pending OAuth authorization request. Only available when OAuth server is enabled (set `GOTRUE_OAUTH_SERVER_ENABLED=true` for self-hosted or enable in Supabase Dashboard).\n',
      operationId: 'getOauthAuthorizationsByAuthorization_id',
      security: [{ APIKeyAuth: [], UserAuth: [] }],
    },
  })
  .post('/oauth/authorizations/:authorization_id/consent', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: OauthModel.postOauthAuthorizationsByAuthorization_idConsentParams,
    body: OauthModel.postOauthAuthorizationsByAuthorization_idConsentBody,
    response: {
      200: OauthModel.postOauthAuthorizationsByAuthorization_idConsentResponse200,
      400: 'ErrorSchema',
      401: 'ErrorSchema',
    },
    detail: {
      tags: ['oauth-server'],
      summary: 'Approve or deny OAuth authorization',
      description:
        'User approves or denies authorization to the OAuth client. Only available when OAuth server is enabled (set `GOTRUE_OAUTH_SERVER_ENABLED=true` for self-hosted or enable in Supabase Dashboard).\n',
      operationId: 'postOauthAuthorizationsByAuthorization_idConsent',
      security: [{ APIKeyAuth: [], UserAuth: [] }],
    },
  })
