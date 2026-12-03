import { Elysia } from 'elysia'
import {
  ClientExceptionSchema,
  DirectoryIdSchema,
  DirectoryNotSharedExceptionSchema,
  EntityDoesNotExistExceptionSchema,
  InvalidTargetExceptionSchema,
  ServiceExceptionSchema,
  TargetIdSchema,
  TargetTypeSchema,
  UnshareDirectoryRequestSchema,
  UnshareDirectoryResultSchema,
  UnshareTargetSchema,
} from '../../components/schemas'
import { XAmzTargetDirectoryservice20150416UnsharedirectoryModel } from './model'

export const xAmzTargetDirectoryservice20150416Unsharedirectory = new Elysia()
  .model({
    ClientException: ClientExceptionSchema,
    DirectoryId: DirectoryIdSchema,
    DirectoryNotSharedException: DirectoryNotSharedExceptionSchema,
    EntityDoesNotExistException: EntityDoesNotExistExceptionSchema,
    InvalidTargetException: InvalidTargetExceptionSchema,
    ServiceException: ServiceExceptionSchema,
    TargetId: TargetIdSchema,
    TargetType: TargetTypeSchema,
    UnshareDirectoryRequest: UnshareDirectoryRequestSchema,
    UnshareDirectoryResult: UnshareDirectoryResultSchema,
    UnshareTarget: UnshareTargetSchema,
  })
  .post('/#X-Amz-Target=DirectoryService_20150416.UnshareDirectory', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetDirectoryservice20150416UnsharedirectoryModel.UnshareDirectoryHeaders,
    body: 'UnshareDirectoryRequest',
    response: {
      200: 'UnshareDirectoryResult',
      480: 'EntityDoesNotExistException',
      481: 'InvalidTargetException',
      482: 'DirectoryNotSharedException',
      483: 'ClientException',
      484: 'ServiceException',
    },
    detail: {
      tags: [],
      description:
        'Stops the directory sharing between the directory owner and consumer accounts. ',
      operationId: 'UnshareDirectory',
    },
  })
