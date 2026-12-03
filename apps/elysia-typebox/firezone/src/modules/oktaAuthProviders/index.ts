import { Elysia, t } from 'elysia'
import {
  OktaAuthProviderSchema,
  OktaAuthProviderListResponseSchema,
  OktaAuthProviderResponseSchema,
  PaginationMetadataSchema,
} from '../../components/schemas'
import { OktaAuthProvidersModel } from './model'

export const oktaAuthProviders = new Elysia()
  .model({
    OktaAuthProvider: OktaAuthProviderSchema,
    OktaAuthProviderListResponse: OktaAuthProviderListResponseSchema,
    OktaAuthProviderResponse: OktaAuthProviderResponseSchema,
    PaginationMetadata: PaginationMetadataSchema,
  })
  .get('/okta_auth_providers', ({ query }) => { throw new Error('Not implemented') }, {
    query: OktaAuthProvidersModel.PortalAPIOktaAuthProviderControllerIndexQuery,
    response: {
      200: 'OktaAuthProviderListResponse',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['Okta Auth Providers'],
      summary: 'List Okta Auth Providers',
      operationId: 'PortalAPI.OktaAuthProviderController.index',
    },
  })
  .get('/okta_auth_providers/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: OktaAuthProvidersModel.PortalAPIOktaAuthProviderControllerShowParams,
    response: {
      200: 'OktaAuthProviderResponse',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['Okta Auth Providers'],
      summary: 'Show Okta Auth Provider',
      operationId: 'PortalAPI.OktaAuthProviderController.show',
    },
  })
