import { Elysia } from 'elysia'
import {
  AmazonResourceNameSchema,
  ArgumentExceptionSchema,
  LimitExceededExceptionSchema,
  LongSchema,
  MessageSchema,
  NameSchema,
  NetworkProfileSchema,
  NetworkProfileTypeSchema,
  NotFoundExceptionSchema,
  PercentIntegerSchema,
  ServiceAccountExceptionSchema,
  UpdateNetworkProfileRequestSchema,
  UpdateNetworkProfileResultSchema,
} from '../../components/schemas'
import { XAmzTargetDevicefarm20150623UpdatenetworkprofileModel } from './model'

export const xAmzTargetDevicefarm20150623Updatenetworkprofile = new Elysia()
  .model({
    AmazonResourceName: AmazonResourceNameSchema,
    ArgumentException: ArgumentExceptionSchema,
    LimitExceededException: LimitExceededExceptionSchema,
    Long: LongSchema,
    Message: MessageSchema,
    Name: NameSchema,
    NetworkProfile: NetworkProfileSchema,
    NetworkProfileType: NetworkProfileTypeSchema,
    NotFoundException: NotFoundExceptionSchema,
    PercentInteger: PercentIntegerSchema,
    ServiceAccountException: ServiceAccountExceptionSchema,
    UpdateNetworkProfileRequest: UpdateNetworkProfileRequestSchema,
    UpdateNetworkProfileResult: UpdateNetworkProfileResultSchema,
  })
  .post('/#X-Amz-Target=DeviceFarm_20150623.UpdateNetworkProfile', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetDevicefarm20150623UpdatenetworkprofileModel.UpdateNetworkProfileHeaders,
    body: 'UpdateNetworkProfileRequest',
    response: {
      200: 'UpdateNetworkProfileResult',
      480: 'ArgumentException',
      481: 'NotFoundException',
      482: 'LimitExceededException',
      483: 'ServiceAccountException',
    },
    detail: {
      tags: [],
      description: 'Updates the network profile.',
      operationId: 'UpdateNetworkProfile',
    },
  })
