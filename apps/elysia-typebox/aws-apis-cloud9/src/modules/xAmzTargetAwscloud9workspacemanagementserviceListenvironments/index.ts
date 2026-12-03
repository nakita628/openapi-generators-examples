import { Elysia } from 'elysia'
import {
  BadRequestExceptionSchema,
  ConflictExceptionSchema,
  EnvironmentIdSchema,
  EnvironmentIdListSchema,
  ForbiddenExceptionSchema,
  InternalServerErrorExceptionSchema,
  LimitExceededExceptionSchema,
  ListEnvironmentsRequestSchema,
  ListEnvironmentsResultSchema,
  MaxResultsSchema,
  NotFoundExceptionSchema,
  StringSchema,
  TooManyRequestsExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetAwscloud9workspacemanagementserviceListenvironmentsModel } from './model'

export const xAmzTargetAwscloud9workspacemanagementserviceListenvironments = new Elysia()
  .model({
    BadRequestException: BadRequestExceptionSchema,
    ConflictException: ConflictExceptionSchema,
    EnvironmentId: EnvironmentIdSchema,
    EnvironmentIdList: EnvironmentIdListSchema,
    ForbiddenException: ForbiddenExceptionSchema,
    InternalServerErrorException: InternalServerErrorExceptionSchema,
    LimitExceededException: LimitExceededExceptionSchema,
    ListEnvironmentsRequest: ListEnvironmentsRequestSchema,
    ListEnvironmentsResult: ListEnvironmentsResultSchema,
    MaxResults: MaxResultsSchema,
    NotFoundException: NotFoundExceptionSchema,
    String: StringSchema,
    TooManyRequestsException: TooManyRequestsExceptionSchema,
  })
  .post(
    '/#X-Amz-Target=AWSCloud9WorkspaceManagementService.ListEnvironments',
    ({ query, headers, body }) => { throw new Error('Not implemented') },
    {
      query:
        XAmzTargetAwscloud9workspacemanagementserviceListenvironmentsModel.ListEnvironmentsQuery,
      headers:
        XAmzTargetAwscloud9workspacemanagementserviceListenvironmentsModel.ListEnvironmentsHeaders,
      body: 'ListEnvironmentsRequest',
      response: {
        200: 'ListEnvironmentsResult',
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
        description: 'Gets a list of Cloud9 development environment identifiers.',
        operationId: 'ListEnvironments',
      },
    },
  )
