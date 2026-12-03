import { Elysia } from 'elysia'
import {
  ConcurrentModificationExceptionSchema,
  InvalidServiceRoleExceptionSchema,
  LimitExceededExceptionSchema,
  ProjectConfigurationExceptionSchema,
  ProjectIdSchema,
  ProjectNotFoundExceptionSchema,
  RemoteAccessAllowedSchema,
  RoleSchema,
  TeamMemberNotFoundExceptionSchema,
  UpdateTeamMemberRequestSchema,
  UpdateTeamMemberResultSchema,
  UserArnSchema,
  ValidationExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetCodestar20170419UpdateteammemberModel } from './model'

export const xAmzTargetCodestar20170419Updateteammember = new Elysia()
  .model({
    ConcurrentModificationException: ConcurrentModificationExceptionSchema,
    InvalidServiceRoleException: InvalidServiceRoleExceptionSchema,
    LimitExceededException: LimitExceededExceptionSchema,
    ProjectConfigurationException: ProjectConfigurationExceptionSchema,
    ProjectId: ProjectIdSchema,
    ProjectNotFoundException: ProjectNotFoundExceptionSchema,
    RemoteAccessAllowed: RemoteAccessAllowedSchema,
    Role: RoleSchema,
    TeamMemberNotFoundException: TeamMemberNotFoundExceptionSchema,
    UpdateTeamMemberRequest: UpdateTeamMemberRequestSchema,
    UpdateTeamMemberResult: UpdateTeamMemberResultSchema,
    UserArn: UserArnSchema,
    ValidationException: ValidationExceptionSchema,
  })
  .post('/#X-Amz-Target=CodeStar_20170419.UpdateTeamMember', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetCodestar20170419UpdateteammemberModel.UpdateTeamMemberHeaders,
    body: 'UpdateTeamMemberRequest',
    response: {
      200: 'UpdateTeamMemberResult',
      480: 'LimitExceededException',
      481: 'ProjectNotFoundException',
      482: 'ValidationException',
      483: 'InvalidServiceRoleException',
      484: 'ProjectConfigurationException',
      485: 'ConcurrentModificationException',
      486: 'TeamMemberNotFoundException',
    },
    detail: {
      tags: [],
      description:
        "Updates a team member's attributes in an AWS CodeStar project. For example, you can change a team member's role in the project, or change whether they have remote access to project resources.",
      operationId: 'UpdateTeamMember',
    },
  })
