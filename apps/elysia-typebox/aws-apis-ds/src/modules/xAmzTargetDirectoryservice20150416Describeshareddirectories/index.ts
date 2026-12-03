import { Elysia } from 'elysia'
import {
  ClientExceptionSchema,
  CreatedDateTimeSchema,
  CustomerIdSchema,
  DescribeSharedDirectoriesRequestSchema,
  DescribeSharedDirectoriesResultSchema,
  DirectoryIdSchema,
  DirectoryIdsSchema,
  EntityDoesNotExistExceptionSchema,
  InvalidNextTokenExceptionSchema,
  InvalidParameterExceptionSchema,
  LastUpdatedDateTimeSchema,
  LimitSchema,
  NextTokenSchema,
  NotesSchema,
  ServiceExceptionSchema,
  ShareMethodSchema,
  ShareStatusSchema,
  SharedDirectoriesSchema,
  SharedDirectorySchema,
  UnsupportedOperationExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetDirectoryservice20150416DescribeshareddirectoriesModel } from './model'

export const xAmzTargetDirectoryservice20150416Describeshareddirectories = new Elysia()
  .model({
    ClientException: ClientExceptionSchema,
    CreatedDateTime: CreatedDateTimeSchema,
    CustomerId: CustomerIdSchema,
    DescribeSharedDirectoriesRequest: DescribeSharedDirectoriesRequestSchema,
    DescribeSharedDirectoriesResult: DescribeSharedDirectoriesResultSchema,
    DirectoryId: DirectoryIdSchema,
    DirectoryIds: DirectoryIdsSchema,
    EntityDoesNotExistException: EntityDoesNotExistExceptionSchema,
    InvalidNextTokenException: InvalidNextTokenExceptionSchema,
    InvalidParameterException: InvalidParameterExceptionSchema,
    LastUpdatedDateTime: LastUpdatedDateTimeSchema,
    Limit: LimitSchema,
    NextToken: NextTokenSchema,
    Notes: NotesSchema,
    ServiceException: ServiceExceptionSchema,
    ShareMethod: ShareMethodSchema,
    ShareStatus: ShareStatusSchema,
    SharedDirectories: SharedDirectoriesSchema,
    SharedDirectory: SharedDirectorySchema,
    UnsupportedOperationException: UnsupportedOperationExceptionSchema,
  })
  .post(
    '/#X-Amz-Target=DirectoryService_20150416.DescribeSharedDirectories',
    ({ query, headers, body }) => { throw new Error('Not implemented') },
    {
      query:
        XAmzTargetDirectoryservice20150416DescribeshareddirectoriesModel.DescribeSharedDirectoriesQuery,
      headers:
        XAmzTargetDirectoryservice20150416DescribeshareddirectoriesModel.DescribeSharedDirectoriesHeaders,
      body: 'DescribeSharedDirectoriesRequest',
      response: {
        200: 'DescribeSharedDirectoriesResult',
        480: 'EntityDoesNotExistException',
        481: 'InvalidNextTokenException',
        482: 'InvalidParameterException',
        483: 'UnsupportedOperationException',
        484: 'ClientException',
        485: 'ServiceException',
      },
      detail: {
        tags: [],
        description: 'Returns the shared directories in your account. ',
        operationId: 'DescribeSharedDirectories',
      },
    },
  )
