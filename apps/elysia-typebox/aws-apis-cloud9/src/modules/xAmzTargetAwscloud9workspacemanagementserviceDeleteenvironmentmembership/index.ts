import { Elysia } from 'elysia'
import {
  BadRequestExceptionSchema,
  ConflictExceptionSchema,
  DeleteEnvironmentMembershipRequestSchema,
  DeleteEnvironmentMembershipResultSchema,
  EnvironmentIdSchema,
  ForbiddenExceptionSchema,
  InternalServerErrorExceptionSchema,
  LimitExceededExceptionSchema,
  NotFoundExceptionSchema,
  TooManyRequestsExceptionSchema,
  UserArnSchema,
} from '../../components/schemas'
import { XAmzTargetAwscloud9workspacemanagementserviceDeleteenvironmentmembershipModel } from './model'

export const xAmzTargetAwscloud9workspacemanagementserviceDeleteenvironmentmembership = new Elysia()
  .model({
    BadRequestException: BadRequestExceptionSchema,
    ConflictException: ConflictExceptionSchema,
    DeleteEnvironmentMembershipRequest: DeleteEnvironmentMembershipRequestSchema,
    DeleteEnvironmentMembershipResult: DeleteEnvironmentMembershipResultSchema,
    EnvironmentId: EnvironmentIdSchema,
    ForbiddenException: ForbiddenExceptionSchema,
    InternalServerErrorException: InternalServerErrorExceptionSchema,
    LimitExceededException: LimitExceededExceptionSchema,
    NotFoundException: NotFoundExceptionSchema,
    TooManyRequestsException: TooManyRequestsExceptionSchema,
    UserArn: UserArnSchema,
  })
  .post(
    '/#X-Amz-Target=AWSCloud9WorkspaceManagementService.DeleteEnvironmentMembership',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetAwscloud9workspacemanagementserviceDeleteenvironmentmembershipModel.DeleteEnvironmentMembershipHeaders,
      body: 'DeleteEnvironmentMembershipRequest',
      response: {
        200: 'DeleteEnvironmentMembershipResult',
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
        description: 'Deletes an environment member from a development environment.',
        operationId: 'DeleteEnvironmentMembership',
      },
    },
  )
