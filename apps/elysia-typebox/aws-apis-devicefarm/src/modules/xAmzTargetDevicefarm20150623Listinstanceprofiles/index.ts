import { Elysia } from 'elysia'
import {
  AmazonResourceNameSchema,
  ArgumentExceptionSchema,
  BooleanSchema,
  InstanceProfileSchema,
  InstanceProfilesSchema,
  IntegerSchema,
  LimitExceededExceptionSchema,
  ListInstanceProfilesRequestSchema,
  ListInstanceProfilesResultSchema,
  MessageSchema,
  NameSchema,
  NotFoundExceptionSchema,
  PackageIdsSchema,
  PaginationTokenSchema,
  ServiceAccountExceptionSchema,
  StringSchema,
} from '../../components/schemas'
import { XAmzTargetDevicefarm20150623ListinstanceprofilesModel } from './model'

export const xAmzTargetDevicefarm20150623Listinstanceprofiles = new Elysia()
  .model({
    AmazonResourceName: AmazonResourceNameSchema,
    ArgumentException: ArgumentExceptionSchema,
    Boolean: BooleanSchema,
    InstanceProfile: InstanceProfileSchema,
    InstanceProfiles: InstanceProfilesSchema,
    Integer: IntegerSchema,
    LimitExceededException: LimitExceededExceptionSchema,
    ListInstanceProfilesRequest: ListInstanceProfilesRequestSchema,
    ListInstanceProfilesResult: ListInstanceProfilesResultSchema,
    Message: MessageSchema,
    Name: NameSchema,
    NotFoundException: NotFoundExceptionSchema,
    PackageIds: PackageIdsSchema,
    PaginationToken: PaginationTokenSchema,
    ServiceAccountException: ServiceAccountExceptionSchema,
    String: StringSchema,
  })
  .post('/#X-Amz-Target=DeviceFarm_20150623.ListInstanceProfiles', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetDevicefarm20150623ListinstanceprofilesModel.ListInstanceProfilesHeaders,
    body: 'ListInstanceProfilesRequest',
    response: {
      200: 'ListInstanceProfilesResult',
      480: 'ArgumentException',
      481: 'NotFoundException',
      482: 'LimitExceededException',
      483: 'ServiceAccountException',
    },
    detail: {
      tags: [],
      description: 'Returns information about all the instance profiles in an AWS account.',
      operationId: 'ListInstanceProfiles',
    },
  })
