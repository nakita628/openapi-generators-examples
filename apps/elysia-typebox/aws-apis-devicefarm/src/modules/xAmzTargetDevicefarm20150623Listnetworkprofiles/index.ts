import { Elysia } from 'elysia'
import {
  AmazonResourceNameSchema,
  ArgumentExceptionSchema,
  LimitExceededExceptionSchema,
  ListNetworkProfilesRequestSchema,
  ListNetworkProfilesResultSchema,
  LongSchema,
  MessageSchema,
  NameSchema,
  NetworkProfileSchema,
  NetworkProfileTypeSchema,
  NetworkProfilesSchema,
  NotFoundExceptionSchema,
  PaginationTokenSchema,
  PercentIntegerSchema,
  ServiceAccountExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetDevicefarm20150623ListnetworkprofilesModel } from './model'

export const xAmzTargetDevicefarm20150623Listnetworkprofiles = new Elysia()
  .model({
    AmazonResourceName: AmazonResourceNameSchema,
    ArgumentException: ArgumentExceptionSchema,
    LimitExceededException: LimitExceededExceptionSchema,
    ListNetworkProfilesRequest: ListNetworkProfilesRequestSchema,
    ListNetworkProfilesResult: ListNetworkProfilesResultSchema,
    Long: LongSchema,
    Message: MessageSchema,
    Name: NameSchema,
    NetworkProfile: NetworkProfileSchema,
    NetworkProfileType: NetworkProfileTypeSchema,
    NetworkProfiles: NetworkProfilesSchema,
    NotFoundException: NotFoundExceptionSchema,
    PaginationToken: PaginationTokenSchema,
    PercentInteger: PercentIntegerSchema,
    ServiceAccountException: ServiceAccountExceptionSchema,
  })
  .post('/#X-Amz-Target=DeviceFarm_20150623.ListNetworkProfiles', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetDevicefarm20150623ListnetworkprofilesModel.ListNetworkProfilesHeaders,
    body: 'ListNetworkProfilesRequest',
    response: {
      200: 'ListNetworkProfilesResult',
      480: 'ArgumentException',
      481: 'NotFoundException',
      482: 'LimitExceededException',
      483: 'ServiceAccountException',
    },
    detail: {
      tags: [],
      description: 'Returns the list of available network profiles.',
      operationId: 'ListNetworkProfiles',
    },
  })
