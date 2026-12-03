import { Elysia, t } from 'elysia'
import {
  OIDCAuthProviderSchema,
  OIDCAuthProviderListResponseSchema,
  OIDCAuthProviderResponseSchema,
  PaginationMetadataSchema,
} from '../../components/schemas'
import { OidcAuthProvidersModel } from './model'

export const oidcAuthProviders = new Elysia()
  .model({
    OIDCAuthProvider: OIDCAuthProviderSchema,
    OIDCAuthProviderListResponse: OIDCAuthProviderListResponseSchema,
    OIDCAuthProviderResponse: OIDCAuthProviderResponseSchema,
    PaginationMetadata: PaginationMetadataSchema,
  })
  .get('/oidc_auth_providers', ({ query }) => { throw new Error('Not implemented') }, {
    query: OidcAuthProvidersModel.PortalAPIOIDCAuthProviderControllerIndexQuery,
    response: {
      200: 'OIDCAuthProviderListResponse',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['OIDC Auth Providers'],
      summary: 'List OIDC Auth Providers',
      operationId: 'PortalAPI.OIDCAuthProviderController.index',
    },
  })
  .get('/oidc_auth_providers/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: OidcAuthProvidersModel.PortalAPIOIDCAuthProviderControllerShowParams,
    response: {
      200: 'OIDCAuthProviderResponse',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['OIDC Auth Providers'],
      summary: 'Show OIDC Auth Provider',
      operationId: 'PortalAPI.OIDCAuthProviderController.show',
    },
  })
