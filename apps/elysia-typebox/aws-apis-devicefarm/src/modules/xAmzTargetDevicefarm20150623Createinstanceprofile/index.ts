import { Elysia } from 'elysia'
import {
  AmazonResourceNameSchema,
  ArgumentExceptionSchema,
  BooleanSchema,
  CreateInstanceProfileRequestSchema,
  CreateInstanceProfileResultSchema,
  InstanceProfileSchema,
  LimitExceededExceptionSchema,
  MessageSchema,
  NameSchema,
  NotFoundExceptionSchema,
  PackageIdsSchema,
  ServiceAccountExceptionSchema,
  StringSchema,
} from '../../components/schemas'
import { XAmzTargetDevicefarm20150623CreateinstanceprofileModel } from './model'

export const xAmzTargetDevicefarm20150623Createinstanceprofile = new Elysia()
  .model({
    AmazonResourceName: AmazonResourceNameSchema,
    ArgumentException: ArgumentExceptionSchema,
    Boolean: BooleanSchema,
    CreateInstanceProfileRequest: CreateInstanceProfileRequestSchema,
    CreateInstanceProfileResult: CreateInstanceProfileResultSchema,
    InstanceProfile: InstanceProfileSchema,
    LimitExceededException: LimitExceededExceptionSchema,
    Message: MessageSchema,
    Name: NameSchema,
    NotFoundException: NotFoundExceptionSchema,
    PackageIds: PackageIdsSchema,
    ServiceAccountException: ServiceAccountExceptionSchema,
    String: StringSchema,
  })
  .post('/#X-Amz-Target=DeviceFarm_20150623.CreateInstanceProfile', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetDevicefarm20150623CreateinstanceprofileModel.CreateInstanceProfileHeaders,
    body: 'CreateInstanceProfileRequest',
    response: {
      200: 'CreateInstanceProfileResult',
      480: 'ArgumentException',
      481: 'NotFoundException',
      482: 'LimitExceededException',
      483: 'ServiceAccountException',
    },
    detail: {
      tags: [],
      description:
        'Creates a profile that can be applied to one or more private fleet device instances.',
      operationId: 'CreateInstanceProfile',
    },
  })
