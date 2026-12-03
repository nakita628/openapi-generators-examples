import { Elysia } from 'elysia'
import {
  AmazonResourceNameSchema,
  ArgumentExceptionSchema,
  DateTimeSchema,
  JobTimeoutMinutesSchema,
  LimitExceededExceptionSchema,
  NameSchema,
  NonEmptyStringSchema,
  NotFoundExceptionSchema,
  ProjectSchema,
  SecurityGroupIdSchema,
  ServiceAccountExceptionSchema,
  SubnetIdSchema,
  UpdateProjectRequestSchema,
  UpdateProjectResultSchema,
  VpcConfigSchema,
  VpcSecurityGroupIdsSchema,
  VpcSubnetIdsSchema,
} from '../../components/schemas'
import { XAmzTargetDevicefarm20150623UpdateprojectModel } from './model'

export const xAmzTargetDevicefarm20150623Updateproject = new Elysia()
  .model({
    AmazonResourceName: AmazonResourceNameSchema,
    ArgumentException: ArgumentExceptionSchema,
    DateTime: DateTimeSchema,
    JobTimeoutMinutes: JobTimeoutMinutesSchema,
    LimitExceededException: LimitExceededExceptionSchema,
    Name: NameSchema,
    NonEmptyString: NonEmptyStringSchema,
    NotFoundException: NotFoundExceptionSchema,
    Project: ProjectSchema,
    SecurityGroupId: SecurityGroupIdSchema,
    ServiceAccountException: ServiceAccountExceptionSchema,
    SubnetId: SubnetIdSchema,
    UpdateProjectRequest: UpdateProjectRequestSchema,
    UpdateProjectResult: UpdateProjectResultSchema,
    VpcConfig: VpcConfigSchema,
    VpcSecurityGroupIds: VpcSecurityGroupIdsSchema,
    VpcSubnetIds: VpcSubnetIdsSchema,
  })
  .post('/#X-Amz-Target=DeviceFarm_20150623.UpdateProject', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetDevicefarm20150623UpdateprojectModel.UpdateProjectHeaders,
    body: 'UpdateProjectRequest',
    response: {
      200: 'UpdateProjectResult',
      480: 'ArgumentException',
      481: 'NotFoundException',
      482: 'LimitExceededException',
      483: 'ServiceAccountException',
    },
    detail: {
      tags: [],
      description: 'Modifies the specified project name, given the project ARN and a new name.',
      operationId: 'UpdateProject',
    },
  })
