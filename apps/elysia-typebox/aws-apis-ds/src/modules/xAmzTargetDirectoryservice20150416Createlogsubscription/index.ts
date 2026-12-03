import { Elysia } from 'elysia'
import {
  ClientExceptionSchema,
  CreateLogSubscriptionRequestSchema,
  CreateLogSubscriptionResultSchema,
  DirectoryIdSchema,
  EntityAlreadyExistsExceptionSchema,
  EntityDoesNotExistExceptionSchema,
  InsufficientPermissionsExceptionSchema,
  LogGroupNameSchema,
  ServiceExceptionSchema,
  UnsupportedOperationExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetDirectoryservice20150416CreatelogsubscriptionModel } from './model'

export const xAmzTargetDirectoryservice20150416Createlogsubscription = new Elysia()
  .model({
    ClientException: ClientExceptionSchema,
    CreateLogSubscriptionRequest: CreateLogSubscriptionRequestSchema,
    CreateLogSubscriptionResult: CreateLogSubscriptionResultSchema,
    DirectoryId: DirectoryIdSchema,
    EntityAlreadyExistsException: EntityAlreadyExistsExceptionSchema,
    EntityDoesNotExistException: EntityDoesNotExistExceptionSchema,
    InsufficientPermissionsException: InsufficientPermissionsExceptionSchema,
    LogGroupName: LogGroupNameSchema,
    ServiceException: ServiceExceptionSchema,
    UnsupportedOperationException: UnsupportedOperationExceptionSchema,
  })
  .post(
    '/#X-Amz-Target=DirectoryService_20150416.CreateLogSubscription',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetDirectoryservice20150416CreatelogsubscriptionModel.CreateLogSubscriptionHeaders,
      body: 'CreateLogSubscriptionRequest',
      response: {
        200: 'CreateLogSubscriptionResult',
        480: 'EntityAlreadyExistsException',
        481: 'EntityDoesNotExistException',
        482: 'UnsupportedOperationException',
        483: 'InsufficientPermissionsException',
        484: 'ClientException',
        485: 'ServiceException',
      },
      detail: {
        tags: [],
        description:
          'Creates a subscription to forward real-time Directory Service domain controller security logs to the specified Amazon CloudWatch log group in your Amazon Web Services account.',
        operationId: 'CreateLogSubscription',
      },
    },
  )
