import { Elysia } from 'elysia'
import {
  ArgumentExceptionSchema,
  DateTimeSchema,
  DeviceFarmArnSchema,
  InternalServiceExceptionSchema,
  LimitExceededExceptionSchema,
  NonEmptyStringSchema,
  NotFoundExceptionSchema,
  ResourceDescriptionSchema,
  ResourceNameSchema,
  SecurityGroupIdsSchema,
  StringSchema,
  SubnetIdsSchema,
  TestGridProjectSchema,
  TestGridVpcConfigSchema,
  UpdateTestGridProjectRequestSchema,
  UpdateTestGridProjectResultSchema,
} from '../../components/schemas'
import { XAmzTargetDevicefarm20150623UpdatetestgridprojectModel } from './model'

export const xAmzTargetDevicefarm20150623Updatetestgridproject = new Elysia()
  .model({
    ArgumentException: ArgumentExceptionSchema,
    DateTime: DateTimeSchema,
    DeviceFarmArn: DeviceFarmArnSchema,
    InternalServiceException: InternalServiceExceptionSchema,
    LimitExceededException: LimitExceededExceptionSchema,
    NonEmptyString: NonEmptyStringSchema,
    NotFoundException: NotFoundExceptionSchema,
    ResourceDescription: ResourceDescriptionSchema,
    ResourceName: ResourceNameSchema,
    SecurityGroupIds: SecurityGroupIdsSchema,
    String: StringSchema,
    SubnetIds: SubnetIdsSchema,
    TestGridProject: TestGridProjectSchema,
    TestGridVpcConfig: TestGridVpcConfigSchema,
    UpdateTestGridProjectRequest: UpdateTestGridProjectRequestSchema,
    UpdateTestGridProjectResult: UpdateTestGridProjectResultSchema,
  })
  .post('/#X-Amz-Target=DeviceFarm_20150623.UpdateTestGridProject', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetDevicefarm20150623UpdatetestgridprojectModel.UpdateTestGridProjectHeaders,
    body: 'UpdateTestGridProjectRequest',
    response: {
      200: 'UpdateTestGridProjectResult',
      480: 'NotFoundException',
      481: 'ArgumentException',
      482: 'LimitExceededException',
      483: 'InternalServiceException',
    },
    detail: {
      tags: [],
      description: 'Change details of a project.',
      operationId: 'UpdateTestGridProject',
    },
  })
