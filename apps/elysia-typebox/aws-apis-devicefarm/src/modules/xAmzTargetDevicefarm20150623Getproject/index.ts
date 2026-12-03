import { Elysia } from 'elysia'
import {
  AmazonResourceNameSchema,
  ArgumentExceptionSchema,
  DateTimeSchema,
  GetProjectRequestSchema,
  GetProjectResultSchema,
  JobTimeoutMinutesSchema,
  LimitExceededExceptionSchema,
  NameSchema,
  NonEmptyStringSchema,
  NotFoundExceptionSchema,
  ProjectSchema,
  SecurityGroupIdSchema,
  ServiceAccountExceptionSchema,
  SubnetIdSchema,
  VpcConfigSchema,
  VpcSecurityGroupIdsSchema,
  VpcSubnetIdsSchema,
} from '../../components/schemas'
import { XAmzTargetDevicefarm20150623GetprojectModel } from './model'

export const xAmzTargetDevicefarm20150623Getproject = new Elysia()
  .model({
    AmazonResourceName: AmazonResourceNameSchema,
    ArgumentException: ArgumentExceptionSchema,
    DateTime: DateTimeSchema,
    GetProjectRequest: GetProjectRequestSchema,
    GetProjectResult: GetProjectResultSchema,
    JobTimeoutMinutes: JobTimeoutMinutesSchema,
    LimitExceededException: LimitExceededExceptionSchema,
    Name: NameSchema,
    NonEmptyString: NonEmptyStringSchema,
    NotFoundException: NotFoundExceptionSchema,
    Project: ProjectSchema,
    SecurityGroupId: SecurityGroupIdSchema,
    ServiceAccountException: ServiceAccountExceptionSchema,
    SubnetId: SubnetIdSchema,
    VpcConfig: VpcConfigSchema,
    VpcSecurityGroupIds: VpcSecurityGroupIdsSchema,
    VpcSubnetIds: VpcSubnetIdsSchema,
  })
  .post('/#X-Amz-Target=DeviceFarm_20150623.GetProject', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetDevicefarm20150623GetprojectModel.GetProjectHeaders,
    body: 'GetProjectRequest',
    response: {
      200: 'GetProjectResult',
      480: 'ArgumentException',
      481: 'NotFoundException',
      482: 'LimitExceededException',
      483: 'ServiceAccountException',
    },
    detail: {
      tags: [],
      description: 'Gets information about a project.',
      operationId: 'GetProject',
    },
  })
