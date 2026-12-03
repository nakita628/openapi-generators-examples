import { Elysia, t } from 'elysia'
import {
  AuthenticationProviderSchema,
  AuthenticationProviderCreateSchema,
  Name2Schema,
  PaginationMetaSchema,
  UpdateAuthenticationProviderRequestSchema,
  ActiveSchema,
  OrganizationIdSchema,
  SettingsSchema,
  SettingsUrlSchema,
  ShortNameSchema,
} from '../../components/schemas'
import { AuthenticationProvidersModel } from './model'

export const authenticationProviders = new Elysia()
  .model({
    AuthenticationProvider: AuthenticationProviderSchema,
    AuthenticationProviderCreate: AuthenticationProviderCreateSchema,
    Name2: Name2Schema,
    PaginationMeta: PaginationMetaSchema,
    UpdateAuthenticationProviderRequest: UpdateAuthenticationProviderRequestSchema,
    Active: ActiveSchema,
    OrganizationId: OrganizationIdSchema,
    Settings: SettingsSchema,
    SettingsUrl: SettingsUrlSchema,
    ShortName: ShortNameSchema,
  })
  .get('/authentication_providers', ({ query }) => { throw new Error('Not implemented') }, {
    query: AuthenticationProvidersModel.findAuthenticationProvidersQuery,
    response: {
      200: AuthenticationProvidersModel.findAuthenticationProvidersResponse200,
      400: t.Void(),
      401: t.Void(),
      404: t.Void(),
    },
    detail: {
      tags: ['Authentication Providers'],
      summary: 'List all SSO authentication providers',
      description: 'Returns a list of your SSO authentication providers.',
      operationId: 'findAuthenticationProviders',
    },
  })
  .post('/authentication_providers', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'AuthenticationProviderCreate',
    response: {
      200: AuthenticationProvidersModel.CreateAuthenticationProviderResponse200,
      422: t.Void(),
    },
    detail: {
      tags: ['Authentication Providers'],
      summary: 'Creates an authentication provider',
      description: 'Creates an authentication provider.',
      operationId: 'CreateAuthenticationProvider',
    },
  })
  .get('/authentication_providers/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: AuthenticationProvidersModel.getAuthenticationProviderParams,
    response: {
      200: AuthenticationProvidersModel.getAuthenticationProviderResponse200,
      401: t.Void(),
      404: t.Void(),
      422: t.Void(),
    },
    detail: {
      tags: ['Authentication Providers'],
      summary: 'Retrieve an authentication provider',
      description: 'Retrieves the details of an existing authentication provider.',
      operationId: 'getAuthenticationProvider',
    },
  })
  .delete('/authentication_providers/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: AuthenticationProvidersModel.DeleteAuthenticationProviderParams,
    response: {
      200: AuthenticationProvidersModel.DeleteAuthenticationProviderResponse200,
      401: t.Void(),
      404: t.Void(),
      422: t.Void(),
    },
    detail: {
      tags: ['Authentication Providers'],
      summary: 'Deletes an authentication provider',
      description: 'Deletes an existing authentication provider.',
      operationId: 'DeleteAuthenticationProvider',
    },
  })
  .patch('/authentication_providers/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: AuthenticationProvidersModel.updateAuthenticationProviderParams,
    body: 'UpdateAuthenticationProviderRequest',
    response: {
      200: AuthenticationProvidersModel.updateAuthenticationProviderResponse200,
      401: t.Void(),
      404: t.Void(),
      422: t.Void(),
    },
    detail: {
      tags: ['Authentication Providers'],
      summary: 'Update a authentication provider',
      description: 'Updates settings of an existing authentication provider.',
      operationId: 'updateAuthenticationProvider',
    },
  })
