import { Elysia } from 'elysia'
import {
  BadRequestExceptionSchema,
  ConflictExceptionSchema,
  DescribeEnvironmentMembershipsRequestSchema,
  DescribeEnvironmentMembershipsResultSchema,
  EnvironmentIdSchema,
  EnvironmentMemberSchema,
  EnvironmentMembersListSchema,
  ForbiddenExceptionSchema,
  InternalServerErrorExceptionSchema,
  LimitExceededExceptionSchema,
  MaxResultsSchema,
  NotFoundExceptionSchema,
  PermissionsSchema,
  PermissionsListSchema,
  StringSchema,
  TimestampSchema,
  TooManyRequestsExceptionSchema,
  UserArnSchema,
} from '../../components/schemas'
import { XAmzTargetAwscloud9workspacemanagementserviceDescribeenvironmentmembershipsModel } from './model'

export const xAmzTargetAwscloud9workspacemanagementserviceDescribeenvironmentmemberships =
  new Elysia()
    .model({
      BadRequestException: BadRequestExceptionSchema,
      ConflictException: ConflictExceptionSchema,
      DescribeEnvironmentMembershipsRequest: DescribeEnvironmentMembershipsRequestSchema,
      DescribeEnvironmentMembershipsResult: DescribeEnvironmentMembershipsResultSchema,
      EnvironmentId: EnvironmentIdSchema,
      EnvironmentMember: EnvironmentMemberSchema,
      EnvironmentMembersList: EnvironmentMembersListSchema,
      ForbiddenException: ForbiddenExceptionSchema,
      InternalServerErrorException: InternalServerErrorExceptionSchema,
      LimitExceededException: LimitExceededExceptionSchema,
      MaxResults: MaxResultsSchema,
      NotFoundException: NotFoundExceptionSchema,
      Permissions: PermissionsSchema,
      PermissionsList: PermissionsListSchema,
      String: StringSchema,
      Timestamp: TimestampSchema,
      TooManyRequestsException: TooManyRequestsExceptionSchema,
      UserArn: UserArnSchema,
    })
    .post(
      '/#X-Amz-Target=AWSCloud9WorkspaceManagementService.DescribeEnvironmentMemberships',
      ({ query, headers, body }) => { throw new Error('Not implemented') },
      {
        query:
          XAmzTargetAwscloud9workspacemanagementserviceDescribeenvironmentmembershipsModel.DescribeEnvironmentMembershipsQuery,
        headers:
          XAmzTargetAwscloud9workspacemanagementserviceDescribeenvironmentmembershipsModel.DescribeEnvironmentMembershipsHeaders,
        body: 'DescribeEnvironmentMembershipsRequest',
        response: {
          200: 'DescribeEnvironmentMembershipsResult',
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
          description:
            'Gets information about environment members for an Cloud9 development environment.',
          operationId: 'DescribeEnvironmentMemberships',
        },
      },
    )
