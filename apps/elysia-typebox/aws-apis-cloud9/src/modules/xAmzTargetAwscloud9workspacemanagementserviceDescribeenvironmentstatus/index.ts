import { Elysia } from 'elysia'
import {
  BadRequestExceptionSchema,
  ConflictExceptionSchema,
  DescribeEnvironmentStatusRequestSchema,
  DescribeEnvironmentStatusResultSchema,
  EnvironmentIdSchema,
  EnvironmentStatusSchema,
  ForbiddenExceptionSchema,
  InternalServerErrorExceptionSchema,
  LimitExceededExceptionSchema,
  NotFoundExceptionSchema,
  StringSchema,
  TooManyRequestsExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetAwscloud9workspacemanagementserviceDescribeenvironmentstatusModel } from './model'

export const xAmzTargetAwscloud9workspacemanagementserviceDescribeenvironmentstatus = new Elysia()
  .model({
    BadRequestException: BadRequestExceptionSchema,
    ConflictException: ConflictExceptionSchema,
    DescribeEnvironmentStatusRequest: DescribeEnvironmentStatusRequestSchema,
    DescribeEnvironmentStatusResult: DescribeEnvironmentStatusResultSchema,
    EnvironmentId: EnvironmentIdSchema,
    EnvironmentStatus: EnvironmentStatusSchema,
    ForbiddenException: ForbiddenExceptionSchema,
    InternalServerErrorException: InternalServerErrorExceptionSchema,
    LimitExceededException: LimitExceededExceptionSchema,
    NotFoundException: NotFoundExceptionSchema,
    String: StringSchema,
    TooManyRequestsException: TooManyRequestsExceptionSchema,
  })
  .post(
    '/#X-Amz-Target=AWSCloud9WorkspaceManagementService.DescribeEnvironmentStatus',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetAwscloud9workspacemanagementserviceDescribeenvironmentstatusModel.DescribeEnvironmentStatusHeaders,
      body: 'DescribeEnvironmentStatusRequest',
      response: {
        200: 'DescribeEnvironmentStatusResult',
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
        description: 'Gets status information for an Cloud9 development environment.',
        operationId: 'DescribeEnvironmentStatus',
      },
    },
  )
