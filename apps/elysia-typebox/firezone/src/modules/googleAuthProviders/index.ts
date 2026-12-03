import { Elysia, t } from 'elysia'
import {
  GoogleAuthProviderSchema,
  GoogleAuthProviderListResponseSchema,
  GoogleAuthProviderResponseSchema,
  PaginationMetadataSchema,
} from '../../components/schemas'
import { GoogleAuthProvidersModel } from './model'

export const googleAuthProviders = new Elysia()
  .model({
    GoogleAuthProvider: GoogleAuthProviderSchema,
    GoogleAuthProviderListResponse: GoogleAuthProviderListResponseSchema,
    GoogleAuthProviderResponse: GoogleAuthProviderResponseSchema,
    PaginationMetadata: PaginationMetadataSchema,
  })
  .get('/google_auth_providers', ({ query }) => { throw new Error('Not implemented') }, {
    query: GoogleAuthProvidersModel.PortalAPIGoogleAuthProviderControllerIndexQuery,
    response: {
      200: 'GoogleAuthProviderListResponse',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['Google Auth Providers'],
      summary: 'List Google Auth Providers',
      operationId: 'PortalAPI.GoogleAuthProviderController.index',
    },
  })
  .get('/google_auth_providers/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: GoogleAuthProvidersModel.PortalAPIGoogleAuthProviderControllerShowParams,
    response: {
      200: 'GoogleAuthProviderResponse',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['Google Auth Providers'],
      summary: 'Show Google Auth Provider',
      operationId: 'PortalAPI.GoogleAuthProviderController.show',
    },
  })
