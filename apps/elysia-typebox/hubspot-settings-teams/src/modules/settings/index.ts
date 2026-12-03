import { Elysia, t } from 'elysia'
import {
  BatchInputTeamMemberAssignmentSchema,
  BatchResponseTeamMemberResponseSchema,
  CollectionResponseTeamMemberResponseForwardPagingSchema,
  CollectionResponseTeamResponseForwardPagingSchema,
  ErrorDetailSchema,
  ForwardPagingSchema,
  NextPageSchema,
  StandardErrorSchema,
  TeamCreateRequestSchema,
  TeamMemberAssignmentSchema,
  TeamMemberResponseSchema,
  TeamResponseSchema,
  TeamUpdateRequestSchema,
} from '../../components/schemas'
import { SettingsModel } from './model'

export const settings = new Elysia()
  .model({
    BatchInputTeamMemberAssignment: BatchInputTeamMemberAssignmentSchema,
    BatchResponseTeamMemberResponse: BatchResponseTeamMemberResponseSchema,
    CollectionResponseTeamMemberResponseForwardPaging:
      CollectionResponseTeamMemberResponseForwardPagingSchema,
    CollectionResponseTeamResponseForwardPaging: CollectionResponseTeamResponseForwardPagingSchema,
    ErrorDetail: ErrorDetailSchema,
    ForwardPaging: ForwardPagingSchema,
    NextPage: NextPageSchema,
    StandardError: StandardErrorSchema,
    TeamCreateRequest: TeamCreateRequestSchema,
    TeamMemberAssignment: TeamMemberAssignmentSchema,
    TeamMemberResponse: TeamMemberResponseSchema,
    TeamResponse: TeamResponseSchema,
    TeamUpdateRequest: TeamUpdateRequestSchema,
  })
  .get('/settings/teams/2026-09', ({ query }) => { throw new Error('Not implemented') }, {
    query: SettingsModel.getSettingsTeams202609Query,
    response: { 200: 'CollectionResponseTeamResponseForwardPaging', default: t.Void() },
    detail: {
      tags: ['Basic'],
      summary: 'List teams',
      description:
        "Retrieve a list of teams from your HubSpot account. This endpoint allows you to paginate through the teams using the 'limit' and 'after' query parameters. It is useful for obtaining an overview of all teams configured in the account.",
      operationId: 'get-/settings/teams/2026-09',
      security: [{ oauth2: ['settings.users.teams.read'] }],
    },
  })
  .post('/settings/teams/2026-09', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'TeamCreateRequest',
    response: { 201: 'TeamResponse', default: t.Void() },
    detail: {
      tags: ['Basic'],
      summary: 'Create Team',
      description:
        "Create a new team in your HubSpot account. This endpoint allows you to define the team's name, parent team, and members. The request body must include the team's name and members. Upon successful creation, the response will include the URL of the newly created team resource.",
      operationId: 'post-/settings/teams/2026-09',
      security: [{ oauth2: ['settings.users.teams.write'] }],
    },
  })
  .get('/settings/teams/2026-09/:teamId', ({ params }) => { throw new Error('Not implemented') }, {
    params: SettingsModel.getSettingsTeams202609TeamIdParams,
    response: { 200: 'TeamResponse', default: t.Void() },
    detail: {
      tags: ['Basic'],
      summary: 'Retrieve team',
      description:
        "Retrieve detailed information about a specific team in your HubSpot account using the team's unique identifier. This endpoint is useful for accessing the team's properties, such as its name and parent team ID, to manage or display team-related data.",
      operationId: 'get-/settings/teams/2026-09/{teamId}',
      security: [{ oauth2: ['settings.users.teams.read'] }],
    },
  })
  .delete('/settings/teams/2026-09/:teamId', ({ params }) => { throw new Error('Not implemented') }, {
    params: SettingsModel.deleteSettingsTeams202609TeamIdParams,
    response: { 204: t.Void(), default: t.Void() },
    detail: {
      tags: ['Basic'],
      summary: 'Delete team',
      description:
        "Delete a specific team from your HubSpot account using the team's unique identifier. This operation will remove the team and its associated data. Ensure that you have the necessary permissions to perform this action.",
      operationId: 'delete-/settings/teams/2026-09/{teamId}',
      security: [{ oauth2: ['settings.users.teams.write'] }],
    },
  })
  .patch('/settings/teams/2026-09/:teamId', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: SettingsModel.patchSettingsTeams202609TeamIdParams,
    body: 'TeamUpdateRequest',
    response: { 200: 'TeamResponse', default: t.Void() },
    detail: {
      tags: ['Basic'],
      summary: 'Update team',
      description:
        "Update the details of a specific team in your HubSpot account. This endpoint allows you to modify the team's information, such as its name or parent team ID. Ensure that the teamId provided in the path is correct, as it identifies the team to be updated.",
      operationId: 'patch-/settings/teams/2026-09/{teamId}',
      security: [{ oauth2: ['settings.users.teams.write'] }],
    },
  })
  .get('/settings/teams/2026-09/:teamId/members', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: SettingsModel.getSettingsTeams202609TeamIdMembersParams,
    query: SettingsModel.getSettingsTeams202609TeamIdMembersQuery,
    response: { 200: 'CollectionResponseTeamMemberResponseForwardPaging', default: t.Void() },
    detail: {
      tags: ['Basic'],
      summary: 'List members',
      description:
        "Retrieve a list of members for a specified team in your HubSpot account. This endpoint allows you to paginate through the team members using the 'limit' and 'after' query parameters. It is useful for managing and viewing team compositions and roles within your organization.",
      operationId: 'get-/settings/teams/2026-09/{teamId}/members',
      security: [{ oauth2: ['settings.users.teams.read'] }],
    },
  })
  .post('/settings/teams/2026-09/:teamId/members', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: SettingsModel.postSettingsTeams202609TeamIdMembersParams,
    body: 'TeamMemberAssignment',
    response: { 201: 'TeamMemberResponse', default: t.Void() },
    detail: {
      tags: ['Basic'],
      summary: 'Add Team Members',
      description:
        'Assign new members to a specific team in your HubSpot account. This endpoint allows you to add users to a team by specifying their user IDs and roles. It is useful for managing team compositions and ensuring the right users have access to team resources.',
      operationId: 'post-/settings/teams/2026-09/{teamId}/members',
      security: [{ oauth2: ['settings.users.teams.write'] }],
    },
  })
  .post('/settings/teams/2026-09/:teamId/members/batch', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: SettingsModel.postSettingsTeams202609TeamIdMembersBatchParams,
    body: 'BatchInputTeamMemberAssignment',
    response: { 200: 'BatchResponseTeamMemberResponse', default: t.Void() },
    detail: {
      tags: ['Batch'],
      summary: 'Batch assign members',
      description:
        'Assign multiple members to a specific team in a single request. This endpoint allows for efficient management of team memberships by processing multiple assignments at once. It is useful for organizations looking to streamline their team management processes.',
      operationId: 'post-/settings/teams/2026-09/{teamId}/members/batch',
      security: [{ oauth2: ['settings.users.teams.write'] }],
    },
  })
  .delete('/settings/teams/2026-09/:teamId/members/:userId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: SettingsModel.deleteSettingsTeams202609TeamIdMembersUserIdParams,
    query: SettingsModel.deleteSettingsTeams202609TeamIdMembersUserIdQuery,
    response: { 204: t.Void(), default: t.Void() },
    detail: {
      tags: ['Basic'],
      summary: 'Delete member',
      description:
        'Remove a specific member from a team in your HubSpot account. This operation requires specifying both the team and user identifiers. It is useful for managing team compositions by removing users who no longer need access or association with a particular team.',
      operationId: 'delete-/settings/teams/2026-09/{teamId}/members/{userId}',
      security: [{ oauth2: ['settings.users.teams.write'] }],
    },
  })
