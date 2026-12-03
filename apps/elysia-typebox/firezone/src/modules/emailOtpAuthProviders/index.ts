import { Elysia, t } from 'elysia'
import {
  EmailOTPAuthProviderSchema,
  EmailOTPAuthProviderListResponseSchema,
  EmailOTPAuthProviderResponseSchema,
  PaginationMetadataSchema,
} from '../../components/schemas'
import { EmailOtpAuthProvidersModel } from './model'

export const emailOtpAuthProviders = new Elysia()
  .model({
    EmailOTPAuthProvider: EmailOTPAuthProviderSchema,
    EmailOTPAuthProviderListResponse: EmailOTPAuthProviderListResponseSchema,
    EmailOTPAuthProviderResponse: EmailOTPAuthProviderResponseSchema,
    PaginationMetadata: PaginationMetadataSchema,
  })
  .get('/email_otp_auth_providers', ({ query }) => { throw new Error('Not implemented') }, {
    query: EmailOtpAuthProvidersModel.PortalAPIEmailOTPAuthProviderControllerIndexQuery,
    response: {
      200: 'EmailOTPAuthProviderListResponse',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['Email OTP Auth Providers'],
      summary: 'List Email OTP Auth Providers',
      operationId: 'PortalAPI.EmailOTPAuthProviderController.index',
    },
  })
  .get('/email_otp_auth_providers/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: EmailOtpAuthProvidersModel.PortalAPIEmailOTPAuthProviderControllerShowParams,
    response: {
      200: 'EmailOTPAuthProviderResponse',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['Email OTP Auth Providers'],
      summary: 'Show Email OTP Auth Provider',
      operationId: 'PortalAPI.EmailOTPAuthProviderController.show',
    },
  })
