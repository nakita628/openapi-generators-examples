import { Elysia } from 'elysia'
import {
  AmazonResourceNameSchema,
  ArgumentExceptionSchema,
  BooleanSchema,
  GetInstanceProfileRequestSchema,
  GetInstanceProfileResultSchema,
  InstanceProfileSchema,
  LimitExceededExceptionSchema,
  MessageSchema,
  NameSchema,
  NotFoundExceptionSchema,
  PackageIdsSchema,
  ServiceAccountExceptionSchema,
  StringSchema,
} from '../../components/schemas'
import { XAmzTargetDevicefarm20150623GetinstanceprofileModel } from './model'

export const xAmzTargetDevicefarm20150623Getinstanceprofile = new Elysia()
  .model({
    AmazonResourceName: AmazonResourceNameSchema,
    ArgumentException: ArgumentExceptionSchema,
    Boolean: BooleanSchema,
    GetInstanceProfileRequest: GetInstanceProfileRequestSchema,
    GetInstanceProfileResult: GetInstanceProfileResultSchema,
    InstanceProfile: InstanceProfileSchema,
    LimitExceededException: LimitExceededExceptionSchema,
    Message: MessageSchema,
    Name: NameSchema,
    NotFoundException: NotFoundExceptionSchema,
    PackageIds: PackageIdsSchema,
    ServiceAccountException: ServiceAccountExceptionSchema,
    String: StringSchema,
  })
  .post('/#X-Amz-Target=DeviceFarm_20150623.GetInstanceProfile', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetDevicefarm20150623GetinstanceprofileModel.GetInstanceProfileHeaders,
    body: 'GetInstanceProfileRequest',
    response: {
      200: 'GetInstanceProfileResult',
      480: 'ArgumentException',
      481: 'NotFoundException',
      482: 'LimitExceededException',
      483: 'ServiceAccountException',
    },
    detail: {
      tags: [],
      description: 'Returns information about the specified instance profile.',
      operationId: 'GetInstanceProfile',
    },
  })
