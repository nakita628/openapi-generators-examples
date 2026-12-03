import { Elysia } from 'elysia'
import {
  ArgumentExceptionSchema,
  DateTimeSchema,
  DeviceFarmArnSchema,
  GetTestGridProjectRequestSchema,
  GetTestGridProjectResultSchema,
  InternalServiceExceptionSchema,
  NonEmptyStringSchema,
  NotFoundExceptionSchema,
  SecurityGroupIdsSchema,
  StringSchema,
  SubnetIdsSchema,
  TestGridProjectSchema,
  TestGridVpcConfigSchema,
} from '../../components/schemas'
import { XAmzTargetDevicefarm20150623GettestgridprojectModel } from './model'

export const xAmzTargetDevicefarm20150623Gettestgridproject = new Elysia()
  .model({
    ArgumentException: ArgumentExceptionSchema,
    DateTime: DateTimeSchema,
    DeviceFarmArn: DeviceFarmArnSchema,
    GetTestGridProjectRequest: GetTestGridProjectRequestSchema,
    GetTestGridProjectResult: GetTestGridProjectResultSchema,
    InternalServiceException: InternalServiceExceptionSchema,
    NonEmptyString: NonEmptyStringSchema,
    NotFoundException: NotFoundExceptionSchema,
    SecurityGroupIds: SecurityGroupIdsSchema,
    String: StringSchema,
    SubnetIds: SubnetIdsSchema,
    TestGridProject: TestGridProjectSchema,
    TestGridVpcConfig: TestGridVpcConfigSchema,
  })
  .post('/#X-Amz-Target=DeviceFarm_20150623.GetTestGridProject', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetDevicefarm20150623GettestgridprojectModel.GetTestGridProjectHeaders,
    body: 'GetTestGridProjectRequest',
    response: {
      200: 'GetTestGridProjectResult',
      480: 'NotFoundException',
      481: 'ArgumentException',
      482: 'InternalServiceException',
    },
    detail: {
      tags: [],
      description: 'Retrieves information about a Selenium testing project.',
      operationId: 'GetTestGridProject',
    },
  })
