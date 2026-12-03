import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  ClientAuthenticationTypeSchema,
  ClientExceptionSchema,
  DirectoryDoesNotExistExceptionSchema,
  DirectoryIdSchema,
  DisableClientAuthenticationRequestSchema,
  DisableClientAuthenticationResultSchema,
  InvalidClientAuthStatusExceptionSchema,
  ServiceExceptionSchema,
  UnsupportedOperationExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetDirectoryservice20150416DisableclientauthenticationModel } from './model'

export const xAmzTargetDirectoryservice20150416Disableclientauthentication = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    ClientAuthenticationType: ClientAuthenticationTypeSchema,
    ClientException: ClientExceptionSchema,
    DirectoryDoesNotExistException: DirectoryDoesNotExistExceptionSchema,
    DirectoryId: DirectoryIdSchema,
    DisableClientAuthenticationRequest: DisableClientAuthenticationRequestSchema,
    DisableClientAuthenticationResult: DisableClientAuthenticationResultSchema,
    InvalidClientAuthStatusException: InvalidClientAuthStatusExceptionSchema,
    ServiceException: ServiceExceptionSchema,
    UnsupportedOperationException: UnsupportedOperationExceptionSchema,
  })
  .post(
    '/#X-Amz-Target=DirectoryService_20150416.DisableClientAuthentication',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetDirectoryservice20150416DisableclientauthenticationModel.DisableClientAuthenticationHeaders,
      body: 'DisableClientAuthenticationRequest',
      response: {
        200: 'DisableClientAuthenticationResult',
        480: 'DirectoryDoesNotExistException',
        481: 'UnsupportedOperationException',
        482: 'InvalidClientAuthStatusException',
        483: 'AccessDeniedException',
        484: 'ClientException',
        485: 'ServiceException',
      },
      detail: {
        tags: [],
        description:
          'Disables alternative client authentication methods for the specified directory. ',
        operationId: 'DisableClientAuthentication',
      },
    },
  )
