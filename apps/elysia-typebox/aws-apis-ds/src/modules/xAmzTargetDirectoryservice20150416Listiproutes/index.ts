import { Elysia } from 'elysia'
import {
  AddedDateTimeSchema,
  CidrIpSchema,
  ClientExceptionSchema,
  DescriptionSchema,
  DirectoryIdSchema,
  EntityDoesNotExistExceptionSchema,
  InvalidNextTokenExceptionSchema,
  InvalidParameterExceptionSchema,
  IpRouteInfoSchema,
  IpRouteStatusMsgSchema,
  IpRouteStatusReasonSchema,
  IpRoutesInfoSchema,
  LimitSchema,
  ListIpRoutesRequestSchema,
  ListIpRoutesResultSchema,
  NextTokenSchema,
  ServiceExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetDirectoryservice20150416ListiproutesModel } from './model'

export const xAmzTargetDirectoryservice20150416Listiproutes = new Elysia()
  .model({
    AddedDateTime: AddedDateTimeSchema,
    CidrIp: CidrIpSchema,
    ClientException: ClientExceptionSchema,
    Description: DescriptionSchema,
    DirectoryId: DirectoryIdSchema,
    EntityDoesNotExistException: EntityDoesNotExistExceptionSchema,
    InvalidNextTokenException: InvalidNextTokenExceptionSchema,
    InvalidParameterException: InvalidParameterExceptionSchema,
    IpRouteInfo: IpRouteInfoSchema,
    IpRouteStatusMsg: IpRouteStatusMsgSchema,
    IpRouteStatusReason: IpRouteStatusReasonSchema,
    IpRoutesInfo: IpRoutesInfoSchema,
    Limit: LimitSchema,
    ListIpRoutesRequest: ListIpRoutesRequestSchema,
    ListIpRoutesResult: ListIpRoutesResultSchema,
    NextToken: NextTokenSchema,
    ServiceException: ServiceExceptionSchema,
  })
  .post('/#X-Amz-Target=DirectoryService_20150416.ListIpRoutes', ({ query, headers, body }) => { throw new Error('Not implemented') }, {
    query: XAmzTargetDirectoryservice20150416ListiproutesModel.ListIpRoutesQuery,
    headers: XAmzTargetDirectoryservice20150416ListiproutesModel.ListIpRoutesHeaders,
    body: 'ListIpRoutesRequest',
    response: {
      200: 'ListIpRoutesResult',
      480: 'EntityDoesNotExistException',
      481: 'InvalidNextTokenException',
      482: 'InvalidParameterException',
      483: 'ClientException',
      484: 'ServiceException',
    },
    detail: {
      tags: [],
      description: 'Lists the address blocks that you have added to a directory.',
      operationId: 'ListIpRoutes',
    },
  })
