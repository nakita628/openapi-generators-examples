import { Elysia } from 'elysia'
import {
  BadRequestExceptionSchema,
  ConflictExceptionSchema,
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
  UpdateEnvironmentMembershipRequestSchema,
  UpdateEnvironmentMembershipResultSchema,
  UserArnSchema,
} from '../../components/schemas'
import { XAmzTargetAwscloud9workspacemanagementserviceUpdateenvironmentmembershipModel } from './model'

export const xAmzTargetAwscloud9workspacemanagementserviceUpdateenvironmentmembership = new Elysia()
  .model({
    BadRequestException: BadRequestExceptionSchema,
    ConflictException: ConflictExceptionSchema,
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
    UpdateEnvironmentMembershipRequest: UpdateEnvironmentMembershipRequestSchema,
    UpdateEnvironmentMembershipResult: UpdateEnvironmentMembershipResultSchema,
    UserArn: UserArnSchema,
  })
  .post(
    '/#X-Amz-Target=AWSCloud9WorkspaceManagementService.UpdateEnvironmentMembership',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetAwscloud9workspacemanagementserviceUpdateenvironmentmembershipModel.UpdateEnvironmentMembershipHeaders,
      body: 'UpdateEnvironmentMembershipRequest',
      response: {
        200: 'UpdateEnvironmentMembershipResult',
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
          'Changes the settings of an existing environment member for an Cloud9 development environment.',
        operationId: 'UpdateEnvironmentMembership',
      },
    },
  )
