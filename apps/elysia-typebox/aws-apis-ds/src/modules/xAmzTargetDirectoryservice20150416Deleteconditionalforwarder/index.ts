import { Elysia } from 'elysia'
import {
  ClientExceptionSchema,
  DeleteConditionalForwarderRequestSchema,
  DeleteConditionalForwarderResultSchema,
  DirectoryIdSchema,
  DirectoryUnavailableExceptionSchema,
  EntityDoesNotExistExceptionSchema,
  InvalidParameterExceptionSchema,
  RemoteDomainNameSchema,
  ServiceExceptionSchema,
  UnsupportedOperationExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetDirectoryservice20150416DeleteconditionalforwarderModel } from './model'

export const xAmzTargetDirectoryservice20150416Deleteconditionalforwarder = new Elysia()
  .model({
    ClientException: ClientExceptionSchema,
    DeleteConditionalForwarderRequest: DeleteConditionalForwarderRequestSchema,
    DeleteConditionalForwarderResult: DeleteConditionalForwarderResultSchema,
    DirectoryId: DirectoryIdSchema,
    DirectoryUnavailableException: DirectoryUnavailableExceptionSchema,
    EntityDoesNotExistException: EntityDoesNotExistExceptionSchema,
    InvalidParameterException: InvalidParameterExceptionSchema,
    RemoteDomainName: RemoteDomainNameSchema,
    ServiceException: ServiceExceptionSchema,
    UnsupportedOperationException: UnsupportedOperationExceptionSchema,
  })
  .post(
    '/#X-Amz-Target=DirectoryService_20150416.DeleteConditionalForwarder',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetDirectoryservice20150416DeleteconditionalforwarderModel.DeleteConditionalForwarderHeaders,
      body: 'DeleteConditionalForwarderRequest',
      response: {
        200: 'DeleteConditionalForwarderResult',
        480: 'EntityDoesNotExistException',
        481: 'DirectoryUnavailableException',
        482: 'InvalidParameterException',
        483: 'UnsupportedOperationException',
        484: 'ClientException',
        485: 'ServiceException',
      },
      detail: {
        tags: [],
        description:
          'Deletes a conditional forwarder that has been set up for your Amazon Web Services directory.',
        operationId: 'DeleteConditionalForwarder',
      },
    },
  )
