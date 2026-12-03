import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  ClientExceptionSchema,
  DirectoryDoesNotExistExceptionSchema,
  DirectoryIdSchema,
  DirectoryUnavailableExceptionSchema,
  RemoveRegionRequestSchema,
  RemoveRegionResultSchema,
  ServiceExceptionSchema,
  UnsupportedOperationExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetDirectoryservice20150416RemoveregionModel } from './model'

export const xAmzTargetDirectoryservice20150416Removeregion = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    ClientException: ClientExceptionSchema,
    DirectoryDoesNotExistException: DirectoryDoesNotExistExceptionSchema,
    DirectoryId: DirectoryIdSchema,
    DirectoryUnavailableException: DirectoryUnavailableExceptionSchema,
    RemoveRegionRequest: RemoveRegionRequestSchema,
    RemoveRegionResult: RemoveRegionResultSchema,
    ServiceException: ServiceExceptionSchema,
    UnsupportedOperationException: UnsupportedOperationExceptionSchema,
  })
  .post('/#X-Amz-Target=DirectoryService_20150416.RemoveRegion', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetDirectoryservice20150416RemoveregionModel.RemoveRegionHeaders,
    body: 'RemoveRegionRequest',
    response: {
      200: 'RemoveRegionResult',
      480: 'DirectoryUnavailableException',
      481: 'DirectoryDoesNotExistException',
      482: 'UnsupportedOperationException',
      483: 'AccessDeniedException',
      484: 'ClientException',
      485: 'ServiceException',
    },
    detail: {
      tags: [],
      description:
        'Stops all replication and removes the domain controllers from the specified Region. You cannot remove the primary Region with this operation. Instead, use the <code>DeleteDirectory</code> API.',
      operationId: 'RemoveRegion',
    },
  })
