import { Elysia } from 'elysia'
import {
  AmazonResourceNameSchema,
  ArgumentExceptionSchema,
  CreateNetworkProfileRequestSchema,
  CreateNetworkProfileResultSchema,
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
import { XAmzTargetDevicefarm20150623CreatenetworkprofileModel } from './model'

export const xAmzTargetDevicefarm20150623Createnetworkprofile = new Elysia()
  .model({
    AmazonResourceName: AmazonResourceNameSchema,
    ArgumentException: ArgumentExceptionSchema,
    CreateNetworkProfileRequest: CreateNetworkProfileRequestSchema,
    CreateNetworkProfileResult: CreateNetworkProfileResultSchema,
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
  .post('/#X-Amz-Target=DeviceFarm_20150623.CreateNetworkProfile', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetDevicefarm20150623CreatenetworkprofileModel.CreateNetworkProfileHeaders,
    body: 'CreateNetworkProfileRequest',
    response: {
      200: 'CreateNetworkProfileResult',
      480: 'ArgumentException',
      481: 'NotFoundException',
      482: 'LimitExceededException',
      483: 'ServiceAccountException',
    },
    detail: {
      tags: [],
      description: 'Creates a network profile.',
      operationId: 'CreateNetworkProfile',
    },
  })
