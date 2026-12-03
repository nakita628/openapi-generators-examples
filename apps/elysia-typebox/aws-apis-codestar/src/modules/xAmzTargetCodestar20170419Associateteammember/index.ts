import { Elysia } from 'elysia'
import {
  AssociateTeamMemberRequestSchema,
  AssociateTeamMemberResultSchema,
  ClientRequestTokenSchema,
  ConcurrentModificationExceptionSchema,
  InvalidServiceRoleExceptionSchema,
  LimitExceededExceptionSchema,
  ProjectConfigurationExceptionSchema,
  ProjectIdSchema,
  ProjectNotFoundExceptionSchema,
  RemoteAccessAllowedSchema,
  RoleSchema,
  TeamMemberAlreadyAssociatedExceptionSchema,
  UserArnSchema,
  ValidationExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetCodestar20170419AssociateteammemberModel } from './model'

export const xAmzTargetCodestar20170419Associateteammember = new Elysia()
  .model({
    AssociateTeamMemberRequest: AssociateTeamMemberRequestSchema,
    AssociateTeamMemberResult: AssociateTeamMemberResultSchema,
    ClientRequestToken: ClientRequestTokenSchema,
    ConcurrentModificationException: ConcurrentModificationExceptionSchema,
    InvalidServiceRoleException: InvalidServiceRoleExceptionSchema,
    LimitExceededException: LimitExceededExceptionSchema,
    ProjectConfigurationException: ProjectConfigurationExceptionSchema,
    ProjectId: ProjectIdSchema,
    ProjectNotFoundException: ProjectNotFoundExceptionSchema,
    RemoteAccessAllowed: RemoteAccessAllowedSchema,
    Role: RoleSchema,
    TeamMemberAlreadyAssociatedException: TeamMemberAlreadyAssociatedExceptionSchema,
    UserArn: UserArnSchema,
    ValidationException: ValidationExceptionSchema,
  })
  .post('/#X-Amz-Target=CodeStar_20170419.AssociateTeamMember', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetCodestar20170419AssociateteammemberModel.AssociateTeamMemberHeaders,
    body: 'AssociateTeamMemberRequest',
    response: {
      200: 'AssociateTeamMemberResult',
      480: 'LimitExceededException',
      481: 'ProjectNotFoundException',
      482: 'TeamMemberAlreadyAssociatedException',
      483: 'ValidationException',
      484: 'InvalidServiceRoleException',
      485: 'ProjectConfigurationException',
      486: 'ConcurrentModificationException',
    },
    detail: {
      tags: [],
      description: 'Adds an IAM user to the team for an AWS CodeStar project.',
      operationId: 'AssociateTeamMember',
    },
  })
