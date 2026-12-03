import { Elysia } from 'elysia'
import {
  ClientExceptionSchema,
  DeleteLogSubscriptionRequestSchema,
  DeleteLogSubscriptionResultSchema,
  DirectoryIdSchema,
  EntityDoesNotExistExceptionSchema,
  ServiceExceptionSchema,
  UnsupportedOperationExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetDirectoryservice20150416DeletelogsubscriptionModel } from './model'

export const xAmzTargetDirectoryservice20150416Deletelogsubscription = new Elysia()
  .model({
    ClientException: ClientExceptionSchema,
    DeleteLogSubscriptionRequest: DeleteLogSubscriptionRequestSchema,
    DeleteLogSubscriptionResult: DeleteLogSubscriptionResultSchema,
    DirectoryId: DirectoryIdSchema,
    EntityDoesNotExistException: EntityDoesNotExistExceptionSchema,
    ServiceException: ServiceExceptionSchema,
    UnsupportedOperationException: UnsupportedOperationExceptionSchema,
  })
  .post(
    '/#X-Amz-Target=DirectoryService_20150416.DeleteLogSubscription',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetDirectoryservice20150416DeletelogsubscriptionModel.DeleteLogSubscriptionHeaders,
      body: 'DeleteLogSubscriptionRequest',
      response: {
        200: 'DeleteLogSubscriptionResult',
        480: 'EntityDoesNotExistException',
        481: 'UnsupportedOperationException',
        482: 'ClientException',
        483: 'ServiceException',
      },
      detail: {
        tags: [],
        description: 'Deletes the specified log subscription.',
        operationId: 'DeleteLogSubscription',
      },
    },
  )
