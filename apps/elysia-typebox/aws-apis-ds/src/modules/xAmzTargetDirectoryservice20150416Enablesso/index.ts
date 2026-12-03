import { Elysia } from 'elysia'
import {
  AuthenticationFailedExceptionSchema,
  ClientExceptionSchema,
  ConnectPasswordSchema,
  DirectoryIdSchema,
  EnableSsoRequestSchema,
  EnableSsoResultSchema,
  EntityDoesNotExistExceptionSchema,
  InsufficientPermissionsExceptionSchema,
  ServiceExceptionSchema,
  UserNameSchema,
} from '../../components/schemas'
import { XAmzTargetDirectoryservice20150416EnablessoModel } from './model'

export const xAmzTargetDirectoryservice20150416Enablesso = new Elysia()
  .model({
    AuthenticationFailedException: AuthenticationFailedExceptionSchema,
    ClientException: ClientExceptionSchema,
    ConnectPassword: ConnectPasswordSchema,
    DirectoryId: DirectoryIdSchema,
    EnableSsoRequest: EnableSsoRequestSchema,
    EnableSsoResult: EnableSsoResultSchema,
    EntityDoesNotExistException: EntityDoesNotExistExceptionSchema,
    InsufficientPermissionsException: InsufficientPermissionsExceptionSchema,
    ServiceException: ServiceExceptionSchema,
    UserName: UserNameSchema,
  })
  .post('/#X-Amz-Target=DirectoryService_20150416.EnableSso', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetDirectoryservice20150416EnablessoModel.EnableSsoHeaders,
    body: 'EnableSsoRequest',
    response: {
      200: 'EnableSsoResult',
      480: 'EntityDoesNotExistException',
      481: 'InsufficientPermissionsException',
      482: 'AuthenticationFailedException',
      483: 'ClientException',
      484: 'ServiceException',
    },
    detail: {
      tags: [],
      description:
        'Enables single sign-on for a directory. Single sign-on allows users in your directory to access certain Amazon Web Services services from a computer joined to the directory without having to enter their credentials separately.',
      operationId: 'EnableSso',
    },
  })
