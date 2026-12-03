import { Elysia } from 'elysia'
import {
  ArgumentExceptionSchema,
  CreateTestGridProjectRequestSchema,
  CreateTestGridProjectResultSchema,
  DateTimeSchema,
  DeviceFarmArnSchema,
  InternalServiceExceptionSchema,
  LimitExceededExceptionSchema,
  NonEmptyStringSchema,
  ResourceDescriptionSchema,
  ResourceNameSchema,
  SecurityGroupIdsSchema,
  StringSchema,
  SubnetIdsSchema,
  TestGridProjectSchema,
  TestGridVpcConfigSchema,
} from '../../components/schemas'
import { XAmzTargetDevicefarm20150623CreatetestgridprojectModel } from './model'

export const xAmzTargetDevicefarm20150623Createtestgridproject = new Elysia()
  .model({
    ArgumentException: ArgumentExceptionSchema,
    CreateTestGridProjectRequest: CreateTestGridProjectRequestSchema,
    CreateTestGridProjectResult: CreateTestGridProjectResultSchema,
    DateTime: DateTimeSchema,
    DeviceFarmArn: DeviceFarmArnSchema,
    InternalServiceException: InternalServiceExceptionSchema,
    LimitExceededException: LimitExceededExceptionSchema,
    NonEmptyString: NonEmptyStringSchema,
    ResourceDescription: ResourceDescriptionSchema,
    ResourceName: ResourceNameSchema,
    SecurityGroupIds: SecurityGroupIdsSchema,
    String: StringSchema,
    SubnetIds: SubnetIdsSchema,
    TestGridProject: TestGridProjectSchema,
    TestGridVpcConfig: TestGridVpcConfigSchema,
  })
  .post('/#X-Amz-Target=DeviceFarm_20150623.CreateTestGridProject', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetDevicefarm20150623CreatetestgridprojectModel.CreateTestGridProjectHeaders,
    body: 'CreateTestGridProjectRequest',
    response: {
      200: 'CreateTestGridProjectResult',
      480: 'ArgumentException',
      481: 'LimitExceededException',
      482: 'InternalServiceException',
    },
    detail: {
      tags: [],
      description:
        'Creates a Selenium testing project. Projects are used to track <a>TestGridSession</a> instances.',
      operationId: 'CreateTestGridProject',
    },
  })
