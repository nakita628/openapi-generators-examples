import { Elysia } from 'elysia'
import {
  AuthenticationFailedExceptionSchema,
  ClientExceptionSchema,
  ConnectPasswordSchema,
  DirectoryIdSchema,
  DisableSsoRequestSchema,
  DisableSsoResultSchema,
  EntityDoesNotExistExceptionSchema,
  InsufficientPermissionsExceptionSchema,
  ServiceExceptionSchema,
  UserNameSchema,
} from '../../components/schemas'
import { XAmzTargetDirectoryservice20150416DisablessoModel } from './model'

export const xAmzTargetDirectoryservice20150416Disablesso = new Elysia()
  .model({
    AuthenticationFailedException: AuthenticationFailedExceptionSchema,
    ClientException: ClientExceptionSchema,
    ConnectPassword: ConnectPasswordSchema,
    DirectoryId: DirectoryIdSchema,
    DisableSsoRequest: DisableSsoRequestSchema,
    DisableSsoResult: DisableSsoResultSchema,
    EntityDoesNotExistException: EntityDoesNotExistExceptionSchema,
    InsufficientPermissionsException: InsufficientPermissionsExceptionSchema,
    ServiceException: ServiceExceptionSchema,
    UserName: UserNameSchema,
  })
  .post('/#X-Amz-Target=DirectoryService_20150416.DisableSso', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetDirectoryservice20150416DisablessoModel.DisableSsoHeaders,
    body: 'DisableSsoRequest',
    response: {
      200: 'DisableSsoResult',
      480: 'EntityDoesNotExistException',
      481: 'InsufficientPermissionsException',
      482: 'AuthenticationFailedException',
      483: 'ClientException',
      484: 'ServiceException',
    },
    detail: {
      tags: [],
      description: 'Disables single-sign on for a directory.',
      operationId: 'DisableSso',
    },
  })
