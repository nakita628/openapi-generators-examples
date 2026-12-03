import { Elysia } from 'elysia'
import {
  ClientExceptionSchema,
  DirectoryAlreadySharedExceptionSchema,
  DirectoryIdSchema,
  EntityDoesNotExistExceptionSchema,
  InvalidParameterExceptionSchema,
  RejectSharedDirectoryRequestSchema,
  RejectSharedDirectoryResultSchema,
  ServiceExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetDirectoryservice20150416RejectshareddirectoryModel } from './model'

export const xAmzTargetDirectoryservice20150416Rejectshareddirectory = new Elysia()
  .model({
    ClientException: ClientExceptionSchema,
    DirectoryAlreadySharedException: DirectoryAlreadySharedExceptionSchema,
    DirectoryId: DirectoryIdSchema,
    EntityDoesNotExistException: EntityDoesNotExistExceptionSchema,
    InvalidParameterException: InvalidParameterExceptionSchema,
    RejectSharedDirectoryRequest: RejectSharedDirectoryRequestSchema,
    RejectSharedDirectoryResult: RejectSharedDirectoryResultSchema,
    ServiceException: ServiceExceptionSchema,
  })
  .post(
    '/#X-Amz-Target=DirectoryService_20150416.RejectSharedDirectory',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetDirectoryservice20150416RejectshareddirectoryModel.RejectSharedDirectoryHeaders,
      body: 'RejectSharedDirectoryRequest',
      response: {
        200: 'RejectSharedDirectoryResult',
        480: 'InvalidParameterException',
        481: 'EntityDoesNotExistException',
        482: 'DirectoryAlreadySharedException',
        483: 'ClientException',
        484: 'ServiceException',
      },
      detail: {
        tags: [],
        description:
          'Rejects a directory sharing request that was sent from the directory owner account.',
        operationId: 'RejectSharedDirectory',
      },
    },
  )
