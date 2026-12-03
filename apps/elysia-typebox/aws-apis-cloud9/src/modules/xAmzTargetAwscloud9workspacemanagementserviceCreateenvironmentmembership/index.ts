import { Elysia } from 'elysia'
import {
  BadRequestExceptionSchema,
  ConflictExceptionSchema,
  CreateEnvironmentMembershipRequestSchema,
  CreateEnvironmentMembershipResultSchema,
  EnvironmentIdSchema,
  EnvironmentMemberSchema,
  ForbiddenExceptionSchema,
  InternalServerErrorExceptionSchema,
  LimitExceededExceptionSchema,
  MemberPermissionsSchema,
  NotFoundExceptionSchema,
  PermissionsSchema,
  StringSchema,
  TimestampSchema,
  TooManyRequestsExceptionSchema,
  UserArnSchema,
} from '../../components/schemas'
import { XAmzTargetAwscloud9workspacemanagementserviceCreateenvironmentmembershipModel } from './model'

export const xAmzTargetAwscloud9workspacemanagementserviceCreateenvironmentmembership = new Elysia()
  .model({
    BadRequestException: BadRequestExceptionSchema,
    ConflictException: ConflictExceptionSchema,
    CreateEnvironmentMembershipRequest: CreateEnvironmentMembershipRequestSchema,
    CreateEnvironmentMembershipResult: CreateEnvironmentMembershipResultSchema,
    EnvironmentId: EnvironmentIdSchema,
    EnvironmentMember: EnvironmentMemberSchema,
    ForbiddenException: ForbiddenExceptionSchema,
    InternalServerErrorException: InternalServerErrorExceptionSchema,
    LimitExceededException: LimitExceededExceptionSchema,
    MemberPermissions: MemberPermissionsSchema,
    NotFoundException: NotFoundExceptionSchema,
    Permissions: PermissionsSchema,
    String: StringSchema,
    Timestamp: TimestampSchema,
    TooManyRequestsException: TooManyRequestsExceptionSchema,
    UserArn: UserArnSchema,
  })
  .post(
    '/#X-Amz-Target=AWSCloud9WorkspaceManagementService.CreateEnvironmentMembership',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetAwscloud9workspacemanagementserviceCreateenvironmentmembershipModel.CreateEnvironmentMembershipHeaders,
      body: 'CreateEnvironmentMembershipRequest',
      response: {
        200: 'CreateEnvironmentMembershipResult',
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
        description: 'Adds an environment member to an Cloud9 development environment.',
        operationId: 'CreateEnvironmentMembership',
      },
    },
  )
