import { Elysia } from 'elysia'
import {
  AmazonResourceNameSchema,
  ArgumentExceptionSchema,
  CreateProjectRequestSchema,
  CreateProjectResultSchema,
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
  TagOperationExceptionSchema,
  VpcConfigSchema,
  VpcSecurityGroupIdsSchema,
  VpcSubnetIdsSchema,
} from '../../components/schemas'
import { XAmzTargetDevicefarm20150623CreateprojectModel } from './model'

export const xAmzTargetDevicefarm20150623Createproject = new Elysia()
  .model({
    AmazonResourceName: AmazonResourceNameSchema,
    ArgumentException: ArgumentExceptionSchema,
    CreateProjectRequest: CreateProjectRequestSchema,
    CreateProjectResult: CreateProjectResultSchema,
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
    TagOperationException: TagOperationExceptionSchema,
    VpcConfig: VpcConfigSchema,
    VpcSecurityGroupIds: VpcSecurityGroupIdsSchema,
    VpcSubnetIds: VpcSubnetIdsSchema,
  })
  .post('/#X-Amz-Target=DeviceFarm_20150623.CreateProject', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetDevicefarm20150623CreateprojectModel.CreateProjectHeaders,
    body: 'CreateProjectRequest',
    response: {
      200: 'CreateProjectResult',
      480: 'ArgumentException',
      481: 'NotFoundException',
      482: 'LimitExceededException',
      483: 'ServiceAccountException',
      484: 'TagOperationException',
    },
    detail: { tags: [], description: 'Creates a project.', operationId: 'CreateProject' },
  })
