import { Elysia } from 'elysia'
import {
  AcceptSharedDirectoryRequestSchema,
  AcceptSharedDirectoryResultSchema,
  ClientExceptionSchema,
  CreatedDateTimeSchema,
  CustomerIdSchema,
  DirectoryAlreadySharedExceptionSchema,
  DirectoryIdSchema,
  EntityDoesNotExistExceptionSchema,
  InvalidParameterExceptionSchema,
  LastUpdatedDateTimeSchema,
  NotesSchema,
  ServiceExceptionSchema,
  ShareMethodSchema,
  ShareStatusSchema,
  SharedDirectorySchema,
} from '../../components/schemas'
import { XAmzTargetDirectoryservice20150416AcceptshareddirectoryModel } from './model'

export const xAmzTargetDirectoryservice20150416Acceptshareddirectory = new Elysia()
  .model({
    AcceptSharedDirectoryRequest: AcceptSharedDirectoryRequestSchema,
    AcceptSharedDirectoryResult: AcceptSharedDirectoryResultSchema,
    ClientException: ClientExceptionSchema,
    CreatedDateTime: CreatedDateTimeSchema,
    CustomerId: CustomerIdSchema,
    DirectoryAlreadySharedException: DirectoryAlreadySharedExceptionSchema,
    DirectoryId: DirectoryIdSchema,
    EntityDoesNotExistException: EntityDoesNotExistExceptionSchema,
    InvalidParameterException: InvalidParameterExceptionSchema,
    LastUpdatedDateTime: LastUpdatedDateTimeSchema,
    Notes: NotesSchema,
    ServiceException: ServiceExceptionSchema,
    ShareMethod: ShareMethodSchema,
    ShareStatus: ShareStatusSchema,
    SharedDirectory: SharedDirectorySchema,
  })
  .post(
    '/#X-Amz-Target=DirectoryService_20150416.AcceptSharedDirectory',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetDirectoryservice20150416AcceptshareddirectoryModel.AcceptSharedDirectoryHeaders,
      body: 'AcceptSharedDirectoryRequest',
      response: {
        200: 'AcceptSharedDirectoryResult',
        480: 'InvalidParameterException',
        481: 'EntityDoesNotExistException',
        482: 'DirectoryAlreadySharedException',
        483: 'ClientException',
        484: 'ServiceException',
      },
      detail: {
        tags: [],
        description:
          'Accepts a directory sharing request that was sent from the directory owner account.',
        operationId: 'AcceptSharedDirectory',
      },
    },
  )
