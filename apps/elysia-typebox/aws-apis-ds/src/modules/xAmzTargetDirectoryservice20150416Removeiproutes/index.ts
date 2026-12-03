import { Elysia } from 'elysia'
import {
  CidrIpSchema,
  CidrIpsSchema,
  ClientExceptionSchema,
  DirectoryIdSchema,
  DirectoryUnavailableExceptionSchema,
  EntityDoesNotExistExceptionSchema,
  InvalidParameterExceptionSchema,
  RemoveIpRoutesRequestSchema,
  RemoveIpRoutesResultSchema,
  ServiceExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetDirectoryservice20150416RemoveiproutesModel } from './model'

export const xAmzTargetDirectoryservice20150416Removeiproutes = new Elysia()
  .model({
    CidrIp: CidrIpSchema,
    CidrIps: CidrIpsSchema,
    ClientException: ClientExceptionSchema,
    DirectoryId: DirectoryIdSchema,
    DirectoryUnavailableException: DirectoryUnavailableExceptionSchema,
    EntityDoesNotExistException: EntityDoesNotExistExceptionSchema,
    InvalidParameterException: InvalidParameterExceptionSchema,
    RemoveIpRoutesRequest: RemoveIpRoutesRequestSchema,
    RemoveIpRoutesResult: RemoveIpRoutesResultSchema,
    ServiceException: ServiceExceptionSchema,
  })
  .post('/#X-Amz-Target=DirectoryService_20150416.RemoveIpRoutes', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetDirectoryservice20150416RemoveiproutesModel.RemoveIpRoutesHeaders,
    body: 'RemoveIpRoutesRequest',
    response: {
      200: 'RemoveIpRoutesResult',
      480: 'EntityDoesNotExistException',
      481: 'InvalidParameterException',
      482: 'DirectoryUnavailableException',
      483: 'ClientException',
      484: 'ServiceException',
    },
    detail: {
      tags: [],
      description: 'Removes IP address blocks from a directory.',
      operationId: 'RemoveIpRoutes',
    },
  })
