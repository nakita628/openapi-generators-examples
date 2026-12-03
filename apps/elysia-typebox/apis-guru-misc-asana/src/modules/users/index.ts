import { Elysia } from 'elysia'
import {
  AsanaNamedResourceSchema,
  AsanaResourceSchema,
  ErrorSchema,
  ErrorResponseSchema,
  TeamCompactSchema,
  TeamMembershipCompactSchema,
  UserBaseResponseSchema,
  UserCompactSchema,
  UserResponseSchema,
  UserTaskListCompactSchema,
  WorkspaceCompactSchema,
  WorkspaceMembershipCompactSchema,
} from '../../components/schemas'
import { UsersModel } from './model'

export const users = new Elysia()
  .model({
    AsanaNamedResource: AsanaNamedResourceSchema,
    AsanaResource: AsanaResourceSchema,
    Error: ErrorSchema,
    ErrorResponse: ErrorResponseSchema,
    TeamCompact: TeamCompactSchema,
    TeamMembershipCompact: TeamMembershipCompactSchema,
    UserBaseResponse: UserBaseResponseSchema,
    UserCompact: UserCompactSchema,
    UserResponse: UserResponseSchema,
    UserTaskListCompact: UserTaskListCompactSchema,
    WorkspaceCompact: WorkspaceCompactSchema,
    WorkspaceMembershipCompact: WorkspaceMembershipCompactSchema,
  })
  .get('/users', ({ query }) => { throw new Error('Not implemented') }, {
    query: UsersModel.getUsersQuery,
    response: {
      200: UsersModel.getUsersResponse200,
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
      500: 'ErrorResponse',
    },
    detail: {
      tags: ['Users'],
      summary: 'Get multiple users',
      description:
        'Returns the user records for all users in all workspaces and organizations accessible to the authenticated user. Accepts an optional workspace ID parameter.\nResults are sorted by user ID.',
      operationId: 'getUsers',
    },
  })
  .get('/users/:user_gid', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: UsersModel.getUserParams,
    query: UsersModel.getUserQuery,
    response: {
      200: UsersModel.getUserResponse200,
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
      500: 'ErrorResponse',
    },
    detail: {
      tags: ['Users'],
      summary: 'Get a user',
      description: 'Returns the full user record for the single user with the provided ID.',
      operationId: 'getUser',
    },
  })
  .get('/users/:user_gid/favorites', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: UsersModel.getFavoritesForUserParams,
    query: UsersModel.getFavoritesForUserQuery,
    response: {
      200: UsersModel.getFavoritesForUserResponse200,
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
      500: 'ErrorResponse',
    },
    detail: {
      tags: ['Users'],
      summary: "Get a user's favorites",
      description:
        "Returns all of a user's favorites in the given workspace, of the given type.\nResults are given in order (The same order as Asana's sidebar).",
      operationId: 'getFavoritesForUser',
    },
  })
  .get('/users/:user_gid/team_memberships', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: UsersModel.getTeamMembershipsForUserParams,
    query: UsersModel.getTeamMembershipsForUserQuery,
    response: {
      200: UsersModel.getTeamMembershipsForUserResponse200,
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
      500: 'ErrorResponse',
    },
    detail: {
      tags: ['Team memberships'],
      summary: 'Get memberships from a user',
      description: 'Returns the compact team membership records for the user.',
      operationId: 'getTeamMembershipsForUser',
    },
  })
  .get('/users/:user_gid/teams', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: UsersModel.getTeamsForUserParams,
    query: UsersModel.getTeamsForUserQuery,
    response: {
      200: UsersModel.getTeamsForUserResponse200,
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
      500: 'ErrorResponse',
    },
    detail: {
      tags: ['Teams'],
      summary: 'Get teams for a user',
      description: 'Returns the compact records for all teams to which the given user is assigned.',
      operationId: 'getTeamsForUser',
    },
  })
  .get('/users/:user_gid/user_task_list', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: UsersModel.getUserTaskListForUserParams,
    query: UsersModel.getUserTaskListForUserQuery,
    response: {
      200: UsersModel.getUserTaskListForUserResponse200,
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
      500: 'ErrorResponse',
    },
    detail: {
      tags: ['User task lists'],
      summary: "Get a user's task list",
      description: "Returns the full record for a user's task list.",
      operationId: 'getUserTaskListForUser',
    },
  })
  .get('/users/:user_gid/workspace_memberships', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: UsersModel.getWorkspaceMembershipsForUserParams,
    query: UsersModel.getWorkspaceMembershipsForUserQuery,
    response: {
      200: UsersModel.getWorkspaceMembershipsForUserResponse200,
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
      500: 'ErrorResponse',
    },
    detail: {
      tags: ['Workspace memberships'],
      summary: 'Get workspace memberships for a user',
      description: 'Returns the compact workspace membership records for the user.',
      operationId: 'getWorkspaceMembershipsForUser',
    },
  })
