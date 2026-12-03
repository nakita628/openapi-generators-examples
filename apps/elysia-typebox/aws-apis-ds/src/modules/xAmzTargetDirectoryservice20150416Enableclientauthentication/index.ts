import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  ClientAuthenticationTypeSchema,
  ClientExceptionSchema,
  DirectoryDoesNotExistExceptionSchema,
  DirectoryIdSchema,
  EnableClientAuthenticationRequestSchema,
  EnableClientAuthenticationResultSchema,
  InvalidClientAuthStatusExceptionSchema,
  NoAvailableCertificateExceptionSchema,
  ServiceExceptionSchema,
  UnsupportedOperationExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetDirectoryservice20150416EnableclientauthenticationModel } from './model'

export const xAmzTargetDirectoryservice20150416Enableclientauthentication = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    ClientAuthenticationType: ClientAuthenticationTypeSchema,
    ClientException: ClientExceptionSchema,
    DirectoryDoesNotExistException: DirectoryDoesNotExistExceptionSchema,
    DirectoryId: DirectoryIdSchema,
    EnableClientAuthenticationRequest: EnableClientAuthenticationRequestSchema,
    EnableClientAuthenticationResult: EnableClientAuthenticationResultSchema,
    InvalidClientAuthStatusException: InvalidClientAuthStatusExceptionSchema,
    NoAvailableCertificateException: NoAvailableCertificateExceptionSchema,
    ServiceException: ServiceExceptionSchema,
    UnsupportedOperationException: UnsupportedOperationExceptionSchema,
  })
  .post(
    '/#X-Amz-Target=DirectoryService_20150416.EnableClientAuthentication',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetDirectoryservice20150416EnableclientauthenticationModel.EnableClientAuthenticationHeaders,
      body: 'EnableClientAuthenticationRequest',
      response: {
        200: 'EnableClientAuthenticationResult',
        480: 'DirectoryDoesNotExistException',
        481: 'UnsupportedOperationException',
        482: 'InvalidClientAuthStatusException',
        483: 'AccessDeniedException',
        484: 'NoAvailableCertificateException',
        485: 'ClientException',
        486: 'ServiceException',
      },
      detail: {
        tags: [],
        description:
          'Enables alternative client authentication methods for the specified directory.',
        operationId: 'EnableClientAuthentication',
      },
    },
  )
