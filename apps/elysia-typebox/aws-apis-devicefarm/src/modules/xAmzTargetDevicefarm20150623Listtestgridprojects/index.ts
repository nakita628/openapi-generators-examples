import { Elysia } from 'elysia'
import {
  ArgumentExceptionSchema,
  DateTimeSchema,
  DeviceFarmArnSchema,
  InternalServiceExceptionSchema,
  ListTestGridProjectsRequestSchema,
  ListTestGridProjectsResultSchema,
  MaxPageSizeSchema,
  NonEmptyStringSchema,
  PaginationTokenSchema,
  SecurityGroupIdsSchema,
  StringSchema,
  SubnetIdsSchema,
  TestGridProjectSchema,
  TestGridProjectsSchema,
  TestGridVpcConfigSchema,
} from '../../components/schemas'
import { XAmzTargetDevicefarm20150623ListtestgridprojectsModel } from './model'

export const xAmzTargetDevicefarm20150623Listtestgridprojects = new Elysia()
  .model({
    ArgumentException: ArgumentExceptionSchema,
    DateTime: DateTimeSchema,
    DeviceFarmArn: DeviceFarmArnSchema,
    InternalServiceException: InternalServiceExceptionSchema,
    ListTestGridProjectsRequest: ListTestGridProjectsRequestSchema,
    ListTestGridProjectsResult: ListTestGridProjectsResultSchema,
    MaxPageSize: MaxPageSizeSchema,
    NonEmptyString: NonEmptyStringSchema,
    PaginationToken: PaginationTokenSchema,
    SecurityGroupIds: SecurityGroupIdsSchema,
    String: StringSchema,
    SubnetIds: SubnetIdsSchema,
    TestGridProject: TestGridProjectSchema,
    TestGridProjects: TestGridProjectsSchema,
    TestGridVpcConfig: TestGridVpcConfigSchema,
  })
  .post(
    '/#X-Amz-Target=DeviceFarm_20150623.ListTestGridProjects',
    ({ query, headers, body }) => { throw new Error('Not implemented') },
    {
      query: XAmzTargetDevicefarm20150623ListtestgridprojectsModel.ListTestGridProjectsQuery,
      headers: XAmzTargetDevicefarm20150623ListtestgridprojectsModel.ListTestGridProjectsHeaders,
      body: 'ListTestGridProjectsRequest',
      response: {
        200: 'ListTestGridProjectsResult',
        480: 'ArgumentException',
        481: 'InternalServiceException',
      },
      detail: {
        tags: [],
        description: 'Gets a list of all Selenium testing projects in your account.',
        operationId: 'ListTestGridProjects',
      },
    },
  )
