import { Elysia } from 'elysia'
import {
  InvalidNextTokenExceptionSchema,
  ListTeamMembersRequestSchema,
  ListTeamMembersResultSchema,
  MaxResultsSchema,
  PaginationTokenSchema,
  ProjectIdSchema,
  ProjectNotFoundExceptionSchema,
  RemoteAccessAllowedSchema,
  RoleSchema,
  TeamMemberSchema,
  TeamMemberResultSchema,
  UserArnSchema,
  ValidationExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetCodestar20170419ListteammembersModel } from './model'

export const xAmzTargetCodestar20170419Listteammembers = new Elysia()
  .model({
    InvalidNextTokenException: InvalidNextTokenExceptionSchema,
    ListTeamMembersRequest: ListTeamMembersRequestSchema,
    ListTeamMembersResult: ListTeamMembersResultSchema,
    MaxResults: MaxResultsSchema,
    PaginationToken: PaginationTokenSchema,
    ProjectId: ProjectIdSchema,
    ProjectNotFoundException: ProjectNotFoundExceptionSchema,
    RemoteAccessAllowed: RemoteAccessAllowedSchema,
    Role: RoleSchema,
    TeamMember: TeamMemberSchema,
    TeamMemberResult: TeamMemberResultSchema,
    UserArn: UserArnSchema,
    ValidationException: ValidationExceptionSchema,
  })
  .post('/#X-Amz-Target=CodeStar_20170419.ListTeamMembers', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetCodestar20170419ListteammembersModel.ListTeamMembersHeaders,
    body: 'ListTeamMembersRequest',
    response: {
      200: 'ListTeamMembersResult',
      480: 'ProjectNotFoundException',
      481: 'InvalidNextTokenException',
      482: 'ValidationException',
    },
    detail: {
      tags: [],
      description: 'Lists all team members associated with a project.',
      operationId: 'ListTeamMembers',
    },
  })
