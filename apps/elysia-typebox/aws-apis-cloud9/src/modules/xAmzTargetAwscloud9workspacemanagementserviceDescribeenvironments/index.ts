import { Elysia } from 'elysia'
import {
  BadRequestExceptionSchema,
  BoundedEnvironmentIdListSchema,
  ConflictExceptionSchema,
  ConnectionTypeSchema,
  DescribeEnvironmentsRequestSchema,
  DescribeEnvironmentsResultSchema,
  EnvironmentSchema,
  EnvironmentDescriptionSchema,
  EnvironmentIdSchema,
  EnvironmentLifecycleSchema,
  EnvironmentLifecycleStatusSchema,
  EnvironmentListSchema,
  EnvironmentNameSchema,
  EnvironmentTypeSchema,
  ForbiddenExceptionSchema,
  InternalServerErrorExceptionSchema,
  LimitExceededExceptionSchema,
  ManagedCredentialsStatusSchema,
  NotFoundExceptionSchema,
  StringSchema,
  TooManyRequestsExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetAwscloud9workspacemanagementserviceDescribeenvironmentsModel } from './model'

export const xAmzTargetAwscloud9workspacemanagementserviceDescribeenvironments = new Elysia()
  .model({
    BadRequestException: BadRequestExceptionSchema,
    BoundedEnvironmentIdList: BoundedEnvironmentIdListSchema,
    ConflictException: ConflictExceptionSchema,
    ConnectionType: ConnectionTypeSchema,
    DescribeEnvironmentsRequest: DescribeEnvironmentsRequestSchema,
    DescribeEnvironmentsResult: DescribeEnvironmentsResultSchema,
    Environment: EnvironmentSchema,
    EnvironmentDescription: EnvironmentDescriptionSchema,
    EnvironmentId: EnvironmentIdSchema,
    EnvironmentLifecycle: EnvironmentLifecycleSchema,
    EnvironmentLifecycleStatus: EnvironmentLifecycleStatusSchema,
    EnvironmentList: EnvironmentListSchema,
    EnvironmentName: EnvironmentNameSchema,
    EnvironmentType: EnvironmentTypeSchema,
    ForbiddenException: ForbiddenExceptionSchema,
    InternalServerErrorException: InternalServerErrorExceptionSchema,
    LimitExceededException: LimitExceededExceptionSchema,
    ManagedCredentialsStatus: ManagedCredentialsStatusSchema,
    NotFoundException: NotFoundExceptionSchema,
    String: StringSchema,
    TooManyRequestsException: TooManyRequestsExceptionSchema,
  })
  .post(
    '/#X-Amz-Target=AWSCloud9WorkspaceManagementService.DescribeEnvironments',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetAwscloud9workspacemanagementserviceDescribeenvironmentsModel.DescribeEnvironmentsHeaders,
      body: 'DescribeEnvironmentsRequest',
      response: {
        200: 'DescribeEnvironmentsResult',
        480: 'BadRequestException',
        481: 'ConflictException',
        482: 'NotFoundException',
        483: 'ForbiddenException',
        484: 'TooManyRequestsException',
        485: 'LimitExceededException',
        486: 'InternalServerErrorException',
      },
      detail: {
        tags: [],
        description: 'Gets information about Cloud9 development environments.',
        operationId: 'DescribeEnvironments',
      },
    },
  )
