import { Elysia, t } from 'elysia'
import {
  EntraAuthProviderSchema,
  EntraAuthProviderListResponseSchema,
  EntraAuthProviderResponseSchema,
  PaginationMetadataSchema,
} from '../../components/schemas'
import { EntraAuthProvidersModel } from './model'

export const entraAuthProviders = new Elysia()
  .model({
    EntraAuthProvider: EntraAuthProviderSchema,
    EntraAuthProviderListResponse: EntraAuthProviderListResponseSchema,
    EntraAuthProviderResponse: EntraAuthProviderResponseSchema,
    PaginationMetadata: PaginationMetadataSchema,
  })
  .get('/entra_auth_providers', ({ query }) => { throw new Error('Not implemented') }, {
    query: EntraAuthProvidersModel.PortalAPIEntraAuthProviderControllerIndexQuery,
    response: {
      200: 'EntraAuthProviderListResponse',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['Entra Auth Providers'],
      summary: 'List Entra Auth Providers',
      operationId: 'PortalAPI.EntraAuthProviderController.index',
    },
  })
  .get('/entra_auth_providers/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: EntraAuthProvidersModel.PortalAPIEntraAuthProviderControllerShowParams,
    response: {
      200: 'EntraAuthProviderResponse',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['Entra Auth Providers'],
      summary: 'Show Entra Auth Provider',
      operationId: 'PortalAPI.EntraAuthProviderController.show',
    },
  })
