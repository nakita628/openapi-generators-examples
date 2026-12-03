import { Elysia } from 'elysia'
import {
  AsanaResourceSchema,
  CustomFieldBaseSchema,
  CustomFieldCompactSchema,
  CustomFieldResponseSchema,
  CustomFieldSettingCompactSchema,
  CustomFieldSettingResponseSchema,
  EmptyResponseSchema,
  EnumOptionSchema,
  ErrorSchema,
  ErrorResponseSchema,
  ProjectBaseSchema,
  ProjectBriefCompactSchema,
  ProjectCompactSchema,
  ProjectRequestSchema,
  ProjectResponseSchema,
  ProjectStatusBaseSchema,
  ProjectStatusCompactSchema,
  ProjectStatusResponseSchema,
  ProjectTemplateCompactSchema,
  StatusUpdateCompactSchema,
  TeamAddUserRequestSchema,
  TeamCompactSchema,
  TeamMembershipCompactSchema,
  TeamRemoveUserRequestSchema,
  TeamRequestSchema,
  TeamResponseSchema,
  UserCompactSchema,
  WorkspaceCompactSchema,
} from '../../components/schemas'
import { TeamsModel } from './model'

export const teams = new Elysia()
  .model({
    AsanaResource: AsanaResourceSchema,
    CustomFieldBase: CustomFieldBaseSchema,
    CustomFieldCompact: CustomFieldCompactSchema,
    CustomFieldResponse: CustomFieldResponseSchema,
    CustomFieldSettingCompact: CustomFieldSettingCompactSchema,
    CustomFieldSettingResponse: CustomFieldSettingResponseSchema,
    EmptyResponse: EmptyResponseSchema,
    EnumOption: EnumOptionSchema,
    Error: ErrorSchema,
    ErrorResponse: ErrorResponseSchema,
    ProjectBase: ProjectBaseSchema,
    ProjectBriefCompact: ProjectBriefCompactSchema,
    ProjectCompact: ProjectCompactSchema,
    ProjectRequest: ProjectRequestSchema,
    ProjectResponse: ProjectResponseSchema,
    ProjectStatusBase: ProjectStatusBaseSchema,
    ProjectStatusCompact: ProjectStatusCompactSchema,
    ProjectStatusResponse: ProjectStatusResponseSchema,
    ProjectTemplateCompact: ProjectTemplateCompactSchema,
    StatusUpdateCompact: StatusUpdateCompactSchema,
    TeamAddUserRequest: TeamAddUserRequestSchema,
    TeamCompact: TeamCompactSchema,
    TeamMembershipCompact: TeamMembershipCompactSchema,
    TeamRemoveUserRequest: TeamRemoveUserRequestSchema,
    TeamRequest: TeamRequestSchema,
    TeamResponse: TeamResponseSchema,
    UserCompact: UserCompactSchema,
    WorkspaceCompact: WorkspaceCompactSchema,
  })
  .put('/teams', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: TeamsModel.updateTeamQuery,
    body: TeamsModel.updateTeamBody,
    response: {
      200: TeamsModel.updateTeamResponse200,
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
      500: 'ErrorResponse',
    },
    detail: {
      tags: ['Teams'],
      summary: 'Update a team',
      description: 'Updates a team within the current workspace.',
      operationId: 'updateTeam',
    },
  })
  .post('/teams', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: TeamsModel.createTeamQuery,
    body: TeamsModel.createTeamBody,
    response: {
      201: TeamsModel.createTeamResponse201,
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
      500: 'ErrorResponse',
    },
    detail: {
      tags: ['Teams'],
      summary: 'Create a team',
      description: 'Creates a team within the current workspace.',
      operationId: 'createTeam',
    },
  })
  .get('/teams/:team_gid', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: TeamsModel.getTeamParams,
    query: TeamsModel.getTeamQuery,
    response: {
      200: TeamsModel.getTeamResponse200,
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
      500: 'ErrorResponse',
    },
    detail: {
      tags: ['Teams'],
      summary: 'Get a team',
      description: 'Returns the full record for a single team.',
      operationId: 'getTeam',
    },
  })
  .post('/teams/:team_gid/addUser', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: TeamsModel.addUserForTeamParams,
    query: TeamsModel.addUserForTeamQuery,
    body: TeamsModel.addUserForTeamBody,
    response: {
      200: TeamsModel.addUserForTeamResponse200,
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
      500: 'ErrorResponse',
    },
    detail: {
      tags: ['Teams'],
      summary: 'Add a user to a team',
      description:
        'The user making this call must be a member of the team in order to add others. The user being added must exist in the same organization as the team.\n\nReturns the complete team membership record for the newly added user.',
      operationId: 'addUserForTeam',
    },
  })
  .get('/teams/:team_gid/project_templates', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: TeamsModel.getProjectTemplatesForTeamParams,
    query: TeamsModel.getProjectTemplatesForTeamQuery,
    response: {
      200: TeamsModel.getProjectTemplatesForTeamResponse200,
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
      500: 'ErrorResponse',
    },
    detail: {
      tags: ['Project templates'],
      summary: "Get a team's project templates",
      description:
        'Returns the compact project template records for all project templates in the team.',
      operationId: 'getProjectTemplatesForTeam',
    },
  })
  .get('/teams/:team_gid/projects', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: TeamsModel.getProjectsForTeamParams,
    query: TeamsModel.getProjectsForTeamQuery,
    response: {
      200: TeamsModel.getProjectsForTeamResponse200,
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
      500: 'ErrorResponse',
    },
    detail: {
      tags: ['Projects'],
      summary: "Get a team's projects",
      description: 'Returns the compact project records for all projects in the team.',
      operationId: 'getProjectsForTeam',
    },
  })
  .post('/teams/:team_gid/projects', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: TeamsModel.createProjectForTeamParams,
    query: TeamsModel.createProjectForTeamQuery,
    body: TeamsModel.createProjectForTeamBody,
    response: {
      201: TeamsModel.createProjectForTeamResponse201,
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
      500: 'ErrorResponse',
    },
    detail: {
      tags: ['Projects'],
      summary: 'Create a project in a team',
      description:
        'Creates a project shared with the given team.\n\nReturns the full record of the newly created project.',
      operationId: 'createProjectForTeam',
    },
  })
  .post('/teams/:team_gid/removeUser', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: TeamsModel.removeUserForTeamParams,
    query: TeamsModel.removeUserForTeamQuery,
    body: TeamsModel.removeUserForTeamBody,
    response: {
      204: TeamsModel.removeUserForTeamResponse204,
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
      500: 'ErrorResponse',
    },
    detail: {
      tags: ['Teams'],
      summary: 'Remove a user from a team',
      description:
        'The user making this call must be a member of the team in order to remove themselves or others.',
      operationId: 'removeUserForTeam',
    },
  })
  .get('/teams/:team_gid/team_memberships', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: TeamsModel.getTeamMembershipsForTeamParams,
    query: TeamsModel.getTeamMembershipsForTeamQuery,
    response: {
      200: TeamsModel.getTeamMembershipsForTeamResponse200,
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
      500: 'ErrorResponse',
    },
    detail: {
      tags: ['Team memberships'],
      summary: 'Get memberships from a team',
      description: 'Returns the compact team memberships for the team.',
      operationId: 'getTeamMembershipsForTeam',
    },
  })
  .get('/teams/:team_gid/users', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: TeamsModel.getUsersForTeamParams,
    query: TeamsModel.getUsersForTeamQuery,
    response: {
      200: TeamsModel.getUsersForTeamResponse200,
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
      500: 'ErrorResponse',
    },
    detail: {
      tags: ['Users'],
      summary: 'Get users in a team',
      description:
        'Returns the compact records for all users that are members of the team.\nResults are sorted alphabetically and limited to 2000. For more results use the `/users` endpoint.',
      operationId: 'getUsersForTeam',
    },
  })
