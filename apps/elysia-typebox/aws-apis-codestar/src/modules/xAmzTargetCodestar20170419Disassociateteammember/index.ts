import { Elysia } from 'elysia'
import {
  ConcurrentModificationExceptionSchema,
  DisassociateTeamMemberRequestSchema,
  DisassociateTeamMemberResultSchema,
  InvalidServiceRoleExceptionSchema,
  ProjectIdSchema,
  ProjectNotFoundExceptionSchema,
  UserArnSchema,
  ValidationExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetCodestar20170419DisassociateteammemberModel } from './model'

export const xAmzTargetCodestar20170419Disassociateteammember = new Elysia()
  .model({
    ConcurrentModificationException: ConcurrentModificationExceptionSchema,
    DisassociateTeamMemberRequest: DisassociateTeamMemberRequestSchema,
    DisassociateTeamMemberResult: DisassociateTeamMemberResultSchema,
    InvalidServiceRoleException: InvalidServiceRoleExceptionSchema,
    ProjectId: ProjectIdSchema,
    ProjectNotFoundException: ProjectNotFoundExceptionSchema,
    UserArn: UserArnSchema,
    ValidationException: ValidationExceptionSchema,
  })
  .post('/#X-Amz-Target=CodeStar_20170419.DisassociateTeamMember', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetCodestar20170419DisassociateteammemberModel.DisassociateTeamMemberHeaders,
    body: 'DisassociateTeamMemberRequest',
    response: {
      200: 'DisassociateTeamMemberResult',
      480: 'ProjectNotFoundException',
      481: 'ValidationException',
      482: 'InvalidServiceRoleException',
      483: 'ConcurrentModificationException',
    },
    detail: {
      tags: [],
      description:
        "Removes a user from a project. Removing a user from a project also removes the IAM policies from that user that allowed access to the project and its resources. Disassociating a team member does not remove that user's profile from AWS CodeStar. It does not remove the user from IAM.",
      operationId: 'DisassociateTeamMember',
    },
  })
