import { Elysia } from 'elysia'
import {
  ClientExceptionSchema,
  CloudOnlyDirectoriesLimitReachedSchema,
  ConnectedDirectoriesLimitReachedSchema,
  DirectoryLimitsSchema,
  EntityDoesNotExistExceptionSchema,
  GetDirectoryLimitsRequestSchema,
  GetDirectoryLimitsResultSchema,
  LimitSchema,
  ServiceExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetDirectoryservice20150416GetdirectorylimitsModel } from './model'

export const xAmzTargetDirectoryservice20150416Getdirectorylimits = new Elysia()
  .model({
    ClientException: ClientExceptionSchema,
    CloudOnlyDirectoriesLimitReached: CloudOnlyDirectoriesLimitReachedSchema,
    ConnectedDirectoriesLimitReached: ConnectedDirectoriesLimitReachedSchema,
    DirectoryLimits: DirectoryLimitsSchema,
    EntityDoesNotExistException: EntityDoesNotExistExceptionSchema,
    GetDirectoryLimitsRequest: GetDirectoryLimitsRequestSchema,
    GetDirectoryLimitsResult: GetDirectoryLimitsResultSchema,
    Limit: LimitSchema,
    ServiceException: ServiceExceptionSchema,
  })
  .post('/#X-Amz-Target=DirectoryService_20150416.GetDirectoryLimits', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetDirectoryservice20150416GetdirectorylimitsModel.GetDirectoryLimitsHeaders,
    body: 'GetDirectoryLimitsRequest',
    response: {
      200: 'GetDirectoryLimitsResult',
      480: 'EntityDoesNotExistException',
      481: 'ClientException',
      482: 'ServiceException',
    },
    detail: {
      tags: [],
      description: 'Obtains directory limit information for the current Region.',
      operationId: 'GetDirectoryLimits',
    },
  })
