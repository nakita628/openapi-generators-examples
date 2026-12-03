import { Elysia } from 'elysia'
import {
  AmazonResourceNameSchema,
  ArgumentExceptionSchema,
  BooleanSchema,
  InstanceProfileSchema,
  LimitExceededExceptionSchema,
  MessageSchema,
  NameSchema,
  NotFoundExceptionSchema,
  PackageIdsSchema,
  ServiceAccountExceptionSchema,
  StringSchema,
  UpdateInstanceProfileRequestSchema,
  UpdateInstanceProfileResultSchema,
} from '../../components/schemas'
import { XAmzTargetDevicefarm20150623UpdateinstanceprofileModel } from './model'

export const xAmzTargetDevicefarm20150623Updateinstanceprofile = new Elysia()
  .model({
    AmazonResourceName: AmazonResourceNameSchema,
    ArgumentException: ArgumentExceptionSchema,
    Boolean: BooleanSchema,
    InstanceProfile: InstanceProfileSchema,
    LimitExceededException: LimitExceededExceptionSchema,
    Message: MessageSchema,
    Name: NameSchema,
    NotFoundException: NotFoundExceptionSchema,
    PackageIds: PackageIdsSchema,
    ServiceAccountException: ServiceAccountExceptionSchema,
    String: StringSchema,
    UpdateInstanceProfileRequest: UpdateInstanceProfileRequestSchema,
    UpdateInstanceProfileResult: UpdateInstanceProfileResultSchema,
  })
  .post('/#X-Amz-Target=DeviceFarm_20150623.UpdateInstanceProfile', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetDevicefarm20150623UpdateinstanceprofileModel.UpdateInstanceProfileHeaders,
    body: 'UpdateInstanceProfileRequest',
    response: {
      200: 'UpdateInstanceProfileResult',
      480: 'ArgumentException',
      481: 'NotFoundException',
      482: 'LimitExceededException',
      483: 'ServiceAccountException',
    },
    detail: {
      tags: [],
      description: 'Updates information about an existing private device instance profile.',
      operationId: 'UpdateInstanceProfile',
    },
  })
