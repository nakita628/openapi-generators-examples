import { Elysia, t } from 'elysia'
import { X509AuthProviderSchema, X509AuthProviderResponseSchema } from '../../components/schemas'
import { X509AuthProviderModel } from './model'

export const x509AuthProvider = new Elysia()
  .model({
    X509AuthProvider: X509AuthProviderSchema,
    X509AuthProviderResponse: X509AuthProviderResponseSchema,
  })
  .get('/x509_auth_provider', () => { throw new Error('Not implemented') }, {
    response: {
      200: 'X509AuthProviderResponse',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['X.509 Auth Providers'],
      summary: 'Show X.509 Auth Provider',
      operationId: 'PortalAPI.X509AuthProviderController.show',
    },
  })
