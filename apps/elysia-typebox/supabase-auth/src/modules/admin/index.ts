import { Elysia, t } from 'elysia'
import {
  CustomOAuthProviderSchemaSchema,
  ErrorSchemaSchema,
  IdentitySchemaSchema,
  MFAFactorSchemaSchema,
  OAuthClientSchemaSchema,
  SAMLAttributeMappingSchemaSchema,
  SSOProviderSchemaSchema,
  UserSchemaSchema,
} from '../../components/schemas'
import { AdminModel } from './model'

export const admin = new Elysia()
  .model({
    CustomOAuthProviderSchema: CustomOAuthProviderSchemaSchema,
    ErrorSchema: ErrorSchemaSchema,
    IdentitySchema: IdentitySchemaSchema,
    MFAFactorSchema: MFAFactorSchemaSchema,
    OAuthClientSchema: OAuthClientSchemaSchema,
    SAMLAttributeMappingSchema: SAMLAttributeMappingSchemaSchema,
    SSOProviderSchema: SSOProviderSchemaSchema,
    UserSchema: UserSchemaSchema,
  })
  .post('/admin/generate_link', ({ body }) => { throw new Error('Not implemented') }, {
    body: AdminModel.postAdminGenerate_linkBody,
    response: {
      200: AdminModel.postAdminGenerate_linkResponse200,
      400: 'ErrorSchema',
      401: 'ErrorSchema',
      403: 'ErrorSchema',
      404: 'ErrorSchema',
      422: 'ErrorSchema',
    },
    detail: {
      tags: ['admin'],
      summary: 'Generate a link to send in an email message.',
      operationId: 'postAdminGenerate_link',
      security: [{ APIKeyAuth: [], AdminAuth: [] }],
    },
  })
  .get('/admin/audit', ({ query }) => { throw new Error('Not implemented') }, {
    query: AdminModel.getAdminAuditQuery,
    response: { 200: AdminModel.getAdminAuditResponse200, 401: 'ErrorSchema', 403: 'ErrorSchema' },
    detail: {
      tags: ['admin'],
      summary: 'Fetch audit log events.',
      operationId: 'getAdminAudit',
      security: [{ APIKeyAuth: [], AdminAuth: [] }],
    },
  })
  .get('/admin/users', ({ query }) => { throw new Error('Not implemented') }, {
    query: AdminModel.getAdminUsersQuery,
    response: { 200: AdminModel.getAdminUsersResponse200, 401: 'ErrorSchema', 403: 'ErrorSchema' },
    detail: {
      tags: ['admin'],
      summary: 'Fetch a listing of users.',
      operationId: 'getAdminUsers',
      security: [{ APIKeyAuth: [], AdminAuth: [] }],
    },
  })
  .get('/admin/users/:userId', ({ params }) => { throw new Error('Not implemented') }, {
    params: AdminModel.getAdminUsersByUserIdParams,
    response: { 200: 'UserSchema', 401: 'ErrorSchema', 403: 'ErrorSchema', 404: 'ErrorSchema' },
    detail: {
      tags: ['admin'],
      summary: 'Fetch user account data for a user.',
      operationId: 'getAdminUsersByUserId',
      security: [{ APIKeyAuth: [], AdminAuth: [] }],
    },
  })
  .put('/admin/users/:userId', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: AdminModel.putAdminUsersByUserIdParams,
    body: 'UserSchema',
    response: { 200: 'UserSchema', 401: 'ErrorSchema', 403: 'ErrorSchema', 404: 'ErrorSchema' },
    detail: {
      tags: ['admin'],
      summary: "Update user's account data.",
      operationId: 'putAdminUsersByUserId',
      security: [{ APIKeyAuth: [], AdminAuth: [] }],
    },
  })
  .delete('/admin/users/:userId', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: AdminModel.deleteAdminUsersByUserIdParams,
    body: AdminModel.deleteAdminUsersByUserIdBody,
    response: {
      200: AdminModel.deleteAdminUsersByUserIdResponse200,
      401: 'ErrorSchema',
      403: 'ErrorSchema',
      404: 'ErrorSchema',
    },
    detail: {
      tags: ['admin'],
      summary: 'Delete a user.',
      operationId: 'deleteAdminUsersByUserId',
      security: [{ APIKeyAuth: [], AdminAuth: [] }],
    },
  })
  .get('/admin/users/:userId/factors', ({ params }) => { throw new Error('Not implemented') }, {
    params: AdminModel.getAdminUsersByUserIdFactorsParams,
    response: {
      200: AdminModel.getAdminUsersByUserIdFactorsResponse200,
      401: 'ErrorSchema',
      403: 'ErrorSchema',
      404: 'ErrorSchema',
    },
    detail: {
      tags: ['admin'],
      summary: 'List all of the MFA factors for a user.',
      operationId: 'getAdminUsersByUserIdFactors',
      security: [{ APIKeyAuth: [], AdminAuth: [] }],
    },
  })
  .put('/admin/users/:userId/factors/:factorId', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: AdminModel.putAdminUsersByUserIdFactorsByFactorIdParams,
    body: AdminModel.putAdminUsersByUserIdFactorsByFactorIdBody,
    response: {
      200: 'MFAFactorSchema',
      401: 'ErrorSchema',
      403: 'ErrorSchema',
      404: 'ErrorSchema',
    },
    detail: {
      tags: ['admin'],
      summary: "Update a user's MFA factor.",
      operationId: 'putAdminUsersByUserIdFactorsByFactorId',
      security: [{ APIKeyAuth: [], AdminAuth: [] }],
    },
  })
  .delete('/admin/users/:userId/factors/:factorId', ({ params }) => { throw new Error('Not implemented') }, {
    params: AdminModel.deleteAdminUsersByUserIdFactorsByFactorIdParams,
    response: {
      200: 'MFAFactorSchema',
      401: 'ErrorSchema',
      403: 'ErrorSchema',
      404: 'ErrorSchema',
    },
    detail: {
      tags: ['admin'],
      summary: "Remove a user's MFA factor.",
      operationId: 'deleteAdminUsersByUserIdFactorsByFactorId',
      security: [{ APIKeyAuth: [], AdminAuth: [] }],
    },
  })
  .get('/admin/sso/providers', () => { throw new Error('Not implemented') }, {
    response: { 200: AdminModel.getAdminSsoProvidersResponse200 },
    detail: {
      tags: ['admin'],
      summary: 'Fetch a list of all registered SSO providers.',
      operationId: 'getAdminSsoProviders',
      security: [{ APIKeyAuth: [], AdminAuth: [] }],
    },
  })
  .post('/admin/sso/providers', ({ body }) => { throw new Error('Not implemented') }, {
    body: AdminModel.postAdminSsoProvidersBody,
    response: {
      200: 'SSOProviderSchema',
      400: 'ErrorSchema',
      401: 'ErrorSchema',
      403: 'ErrorSchema',
    },
    detail: {
      tags: ['admin'],
      summary: 'Register a new SSO provider.',
      operationId: 'postAdminSsoProviders',
      security: [{ APIKeyAuth: [], AdminAuth: [] }],
    },
  })
  .get('/admin/sso/providers/:ssoProviderId', ({ params }) => { throw new Error('Not implemented') }, {
    params: AdminModel.getAdminSsoProvidersBySsoProviderIdParams,
    response: {
      200: 'SSOProviderSchema',
      401: 'ErrorSchema',
      403: 'ErrorSchema',
      404: 'ErrorSchema',
    },
    detail: {
      tags: ['admin'],
      summary: 'Fetch SSO provider details.',
      operationId: 'getAdminSsoProvidersBySsoProviderId',
      security: [{ APIKeyAuth: [], AdminAuth: [] }],
    },
  })
  .put('/admin/sso/providers/:ssoProviderId', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: AdminModel.putAdminSsoProvidersBySsoProviderIdParams,
    body: AdminModel.putAdminSsoProvidersBySsoProviderIdBody,
    response: {
      200: 'SSOProviderSchema',
      400: 'ErrorSchema',
      401: 'ErrorSchema',
      403: 'ErrorSchema',
      404: 'ErrorSchema',
    },
    detail: {
      tags: ['admin'],
      summary: 'Update details about a SSO provider.',
      description:
        'You can only update only one of `metadata_url` or `metadata_xml` at once. The SAML Metadata represented by these updates must advertize the same Identity Provider EntityID. Do not include the `domains` or `attribute_mapping` property to keep the existing database values. `dedicated_scope` cannot be changed once the provider is created, and this request fails if it is included.\n',
      operationId: 'putAdminSsoProvidersBySsoProviderId',
      security: [{ APIKeyAuth: [], AdminAuth: [] }],
    },
  })
  .delete('/admin/sso/providers/:ssoProviderId', ({ params }) => { throw new Error('Not implemented') }, {
    params: AdminModel.deleteAdminSsoProvidersBySsoProviderIdParams,
    response: {
      200: 'SSOProviderSchema',
      401: 'ErrorSchema',
      403: 'ErrorSchema',
      404: 'ErrorSchema',
    },
    detail: {
      tags: ['admin'],
      summary: 'Remove an SSO provider.',
      operationId: 'deleteAdminSsoProvidersBySsoProviderId',
      security: [{ APIKeyAuth: [], AdminAuth: [] }],
    },
  })
  .get('/admin/oauth/clients', ({ query }) => { throw new Error('Not implemented') }, {
    query: AdminModel.getAdminOauthClientsQuery,
    response: {
      200: AdminModel.getAdminOauthClientsResponse200,
      401: 'ErrorSchema',
      403: 'ErrorSchema',
    },
    detail: {
      tags: ['admin', 'oauth-server'],
      summary: 'List OAuth clients (admin)',
      description:
        'Retrieves a list of all registered OAuth clients. Only available when OAuth server is enabled.\n',
      operationId: 'getAdminOauthClients',
      security: [{ APIKeyAuth: [], AdminAuth: [] }],
    },
  })
  .post('/admin/oauth/clients', ({ body }) => { throw new Error('Not implemented') }, {
    body: AdminModel.postAdminOauthClientsBody,
    response: {
      201: 'OAuthClientSchema',
      400: 'ErrorSchema',
      401: 'ErrorSchema',
      403: 'ErrorSchema',
    },
    detail: {
      tags: ['admin', 'oauth-server'],
      summary: 'Register OAuth client (admin)',
      description:
        'Manually register a new OAuth client (admin endpoint). Only available when OAuth server is enabled.\n',
      operationId: 'postAdminOauthClients',
      security: [{ APIKeyAuth: [], AdminAuth: [] }],
    },
  })
  .get('/admin/oauth/clients/:client_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: AdminModel.getAdminOauthClientsByClient_idParams,
    response: {
      200: 'OAuthClientSchema',
      401: 'ErrorSchema',
      403: 'ErrorSchema',
      404: 'ErrorSchema',
    },
    detail: {
      tags: ['admin', 'oauth-server'],
      summary: 'Get OAuth client details (admin)',
      description:
        'Retrieves details of a specific OAuth client. Only available when OAuth server is enabled.\n',
      operationId: 'getAdminOauthClientsByClient_id',
      security: [{ APIKeyAuth: [], AdminAuth: [] }],
    },
  })
  .put('/admin/oauth/clients/:client_id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: AdminModel.putAdminOauthClientsByClient_idParams,
    body: AdminModel.putAdminOauthClientsByClient_idBody,
    response: {
      200: 'OAuthClientSchema',
      400: 'ErrorSchema',
      401: 'ErrorSchema',
      403: 'ErrorSchema',
      404: 'ErrorSchema',
    },
    detail: {
      tags: ['admin', 'oauth-server'],
      summary: 'Update OAuth client (admin)',
      description:
        'Updates an existing OAuth client registration. Only the provided fields will be updated. Only available when OAuth server is enabled.\n',
      operationId: 'putAdminOauthClientsByClient_id',
      security: [{ APIKeyAuth: [], AdminAuth: [] }],
    },
  })
  .delete('/admin/oauth/clients/:client_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: AdminModel.deleteAdminOauthClientsByClient_idParams,
    response: { 204: t.Void(), 401: 'ErrorSchema', 403: 'ErrorSchema', 404: 'ErrorSchema' },
    detail: {
      tags: ['admin', 'oauth-server'],
      summary: 'Delete OAuth client (admin)',
      description:
        'Removes an OAuth client registration. Only available when OAuth server is enabled.\n',
      operationId: 'deleteAdminOauthClientsByClient_id',
      security: [{ APIKeyAuth: [], AdminAuth: [] }],
    },
  })
  .post('/admin/oauth/clients/:client_id/regenerate_secret', ({ params }) => { throw new Error('Not implemented') }, {
    params: AdminModel.postAdminOauthClientsByClient_idRegenerate_secretParams,
    response: {
      200: 'OAuthClientSchema',
      400: 'ErrorSchema',
      401: 'ErrorSchema',
      403: 'ErrorSchema',
      404: 'ErrorSchema',
    },
    detail: {
      tags: ['admin', 'oauth-server'],
      summary: 'Regenerate OAuth client secret (admin)',
      description:
        'Regenerates the client secret for a confidential OAuth client. Only available when OAuth server is enabled. This endpoint can only be used for confidential clients, not public clients.\n',
      operationId: 'postAdminOauthClientsByClient_idRegenerate_secret',
      security: [{ APIKeyAuth: [], AdminAuth: [] }],
    },
  })
  .get('/admin/custom-providers', ({ query }) => { throw new Error('Not implemented') }, {
    query: AdminModel.getAdminCustomProvidersQuery,
    response: {
      200: AdminModel.getAdminCustomProvidersResponse200,
      400: 'ErrorSchema',
      401: 'ErrorSchema',
      403: 'ErrorSchema',
    },
    detail: {
      tags: ['admin', 'oauth-client'],
      summary: 'List all custom OIDC/OAuth providers',
      description:
        'Retrieves a list of all custom OAuth 2.0 and OIDC provider configurations. Optionally filter by provider type. Only available when custom OIDC/OAuth providers are enabled (set `GOTRUE_CUSTOM_OAUTH_ENABLED=true` for self-hosted or enable in Supabase Dashboard).\n',
      operationId: 'getAdminCustomProviders',
      security: [{ APIKeyAuth: [], AdminAuth: [] }],
    },
  })
  .post('/admin/custom-providers', ({ body }) => { throw new Error('Not implemented') }, {
    body: AdminModel.postAdminCustomProvidersBody,
    response: {
      201: 'CustomOAuthProviderSchema',
      400: 'ErrorSchema',
      401: 'ErrorSchema',
      403: 'ErrorSchema',
    },
    detail: {
      tags: ['admin', 'oauth-client'],
      summary: 'Create a new custom OIDC/OAuth provider',
      description:
        "Creates a new custom OAuth 2.0 or OIDC provider configuration. Required fields differ based on provider_type. Only available when custom OIDC/OAuth providers are enabled. For OIDC providers, the server fetches and validates the OpenID Connect discovery document from the issuer's well-known endpoint (or the provided discovery_url) at creation time. This ensures the issuer is reachable and correctly configured before the provider is stored.\n",
      operationId: 'postAdminCustomProviders',
      security: [{ APIKeyAuth: [], AdminAuth: [] }],
    },
  })
  .get('/admin/custom-providers/:identifier', ({ params }) => { throw new Error('Not implemented') }, {
    params: AdminModel.getAdminCustomProvidersByIdentifierParams,
    response: {
      200: 'CustomOAuthProviderSchema',
      400: 'ErrorSchema',
      401: 'ErrorSchema',
      403: 'ErrorSchema',
      404: 'ErrorSchema',
    },
    detail: {
      tags: ['admin', 'oauth-client'],
      summary: 'Get custom OIDC/OAuth provider details',
      description:
        'Retrieves details of a specific custom OIDC/OAuth provider. Only available when custom OIDC/OAuth providers are enabled.\n',
      operationId: 'getAdminCustomProvidersByIdentifier',
      security: [{ APIKeyAuth: [], AdminAuth: [] }],
    },
  })
  .put('/admin/custom-providers/:identifier', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: AdminModel.putAdminCustomProvidersByIdentifierParams,
    body: AdminModel.putAdminCustomProvidersByIdentifierBody,
    response: {
      200: 'CustomOAuthProviderSchema',
      400: 'ErrorSchema',
      401: 'ErrorSchema',
      403: 'ErrorSchema',
      404: 'ErrorSchema',
    },
    detail: {
      tags: ['admin', 'oauth-client'],
      summary: 'Update custom OIDC/OAuth provider',
      description:
        'Updates an existing custom OIDC/OAuth provider. All fields are optional. Only provided fields will be updated. Only available when custom OIDC/OAuth providers are enabled. When `issuer` or `discovery_url` is changed on an OIDC provider, the server re-fetches and validates the discovery document before persisting.\n',
      operationId: 'putAdminCustomProvidersByIdentifier',
      security: [{ APIKeyAuth: [], AdminAuth: [] }],
    },
  })
  .delete('/admin/custom-providers/:identifier', ({ params }) => { throw new Error('Not implemented') }, {
    params: AdminModel.deleteAdminCustomProvidersByIdentifierParams,
    response: {
      204: t.Void(),
      400: 'ErrorSchema',
      401: 'ErrorSchema',
      403: 'ErrorSchema',
      404: 'ErrorSchema',
    },
    detail: {
      tags: ['admin', 'oauth-client'],
      summary: 'Delete custom OIDC/OAuth provider',
      description:
        'Permanently removes a custom OIDC/OAuth provider configuration. Only available when custom OIDC/OAuth providers are enabled.\n',
      operationId: 'deleteAdminCustomProvidersByIdentifier',
      security: [{ APIKeyAuth: [], AdminAuth: [] }],
    },
  })
