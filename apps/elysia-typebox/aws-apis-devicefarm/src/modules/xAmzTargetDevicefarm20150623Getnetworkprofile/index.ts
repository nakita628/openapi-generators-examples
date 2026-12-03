import { Elysia } from 'elysia'
import {
  AmazonResourceNameSchema,
  ArgumentExceptionSchema,
  GetNetworkProfileRequestSchema,
  GetNetworkProfileResultSchema,
  LimitExceededExceptionSchema,
  LongSchema,
  MessageSchema,
  NameSchema,
  NetworkProfileSchema,
  NetworkProfileTypeSchema,
  NotFoundExceptionSchema,
  PercentIntegerSchema,
  ServiceAccountExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetDevicefarm20150623GetnetworkprofileModel } from './model'

export const xAmzTargetDevicefarm20150623Getnetworkprofile = new Elysia()
  .model({
    AmazonResourceName: AmazonResourceNameSchema,
    ArgumentException: ArgumentExceptionSchema,
    GetNetworkProfileRequest: GetNetworkProfileRequestSchema,
    GetNetworkProfileResult: GetNetworkProfileResultSchema,
    LimitExceededException: LimitExceededExceptionSchema,
    Long: LongSchema,
    Message: MessageSchema,
    Name: NameSchema,
    NetworkProfile: NetworkProfileSchema,
    NetworkProfileType: NetworkProfileTypeSchema,
    NotFoundException: NotFoundExceptionSchema,
    PercentInteger: PercentIntegerSchema,
    ServiceAccountException: ServiceAccountExceptionSchema,
  })
  .post('/#X-Amz-Target=DeviceFarm_20150623.GetNetworkProfile', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetDevicefarm20150623GetnetworkprofileModel.GetNetworkProfileHeaders,
    body: 'GetNetworkProfileRequest',
    response: {
      200: 'GetNetworkProfileResult',
      480: 'ArgumentException',
      481: 'NotFoundException',
      482: 'LimitExceededException',
      483: 'ServiceAccountException',
    },
    detail: {
      tags: [],
      description: 'Returns information about a network profile.',
      operationId: 'GetNetworkProfile',
    },
  })
