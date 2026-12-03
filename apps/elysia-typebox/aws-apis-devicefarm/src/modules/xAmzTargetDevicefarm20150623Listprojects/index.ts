import { Elysia } from 'elysia'
import {
  AmazonResourceNameSchema,
  ArgumentExceptionSchema,
  DateTimeSchema,
  JobTimeoutMinutesSchema,
  LimitExceededExceptionSchema,
  ListProjectsRequestSchema,
  ListProjectsResultSchema,
  NameSchema,
  NonEmptyStringSchema,
  NotFoundExceptionSchema,
  PaginationTokenSchema,
  ProjectSchema,
  ProjectsSchema,
  SecurityGroupIdSchema,
  ServiceAccountExceptionSchema,
  SubnetIdSchema,
  VpcConfigSchema,
  VpcSecurityGroupIdsSchema,
  VpcSubnetIdsSchema,
} from '../../components/schemas'
import { XAmzTargetDevicefarm20150623ListprojectsModel } from './model'

export const xAmzTargetDevicefarm20150623Listprojects = new Elysia()
  .model({
    AmazonResourceName: AmazonResourceNameSchema,
    ArgumentException: ArgumentExceptionSchema,
    DateTime: DateTimeSchema,
    JobTimeoutMinutes: JobTimeoutMinutesSchema,
    LimitExceededException: LimitExceededExceptionSchema,
    ListProjectsRequest: ListProjectsRequestSchema,
    ListProjectsResult: ListProjectsResultSchema,
    Name: NameSchema,
    NonEmptyString: NonEmptyStringSchema,
    NotFoundException: NotFoundExceptionSchema,
    PaginationToken: PaginationTokenSchema,
    Project: ProjectSchema,
    Projects: ProjectsSchema,
    SecurityGroupId: SecurityGroupIdSchema,
    ServiceAccountException: ServiceAccountExceptionSchema,
    SubnetId: SubnetIdSchema,
    VpcConfig: VpcConfigSchema,
    VpcSecurityGroupIds: VpcSecurityGroupIdsSchema,
    VpcSubnetIds: VpcSubnetIdsSchema,
  })
  .post('/#X-Amz-Target=DeviceFarm_20150623.ListProjects', ({ query, headers, body }) => { throw new Error('Not implemented') }, {
    query: XAmzTargetDevicefarm20150623ListprojectsModel.ListProjectsQuery,
    headers: XAmzTargetDevicefarm20150623ListprojectsModel.ListProjectsHeaders,
    body: 'ListProjectsRequest',
    response: {
      200: 'ListProjectsResult',
      480: 'ArgumentException',
      481: 'NotFoundException',
      482: 'LimitExceededException',
      483: 'ServiceAccountException',
    },
    detail: {
      tags: [],
      description: 'Gets information about projects.',
      operationId: 'ListProjects',
    },
  })
