import { Elysia } from 'elysia'
import {
  AsanaNamedResourceSchema,
  CustomFieldCompactSchema,
  EnumOptionSchema,
  ErrorSchema,
  ErrorResponseSchema,
  MarkNotificationsRequestSchema,
  MarkNotificationsResponseSchema,
  NextPageSchema,
  NotificationBaseSchema,
  NotificationCompactSchema,
  NotificationResponseSchema,
  StoryCompactSchema,
  TeamCompactSchema,
  TeamMembershipCompactSchema,
  UserBaseResponseSchema,
  UserCompactSchema,
  UserResponseSchema,
  UserTaskListCompactSchema,
  UserUpdateRequestSchema,
  WorkspaceCompactSchema,
  WorkspaceMembershipCompactSchema,
} from '../../components/schemas'
import { UsersModel } from './model'

export const users = new Elysia()
  .model({
    AsanaNamedResource: AsanaNamedResourceSchema,
    CustomFieldCompact: CustomFieldCompactSchema,
    EnumOption: EnumOptionSchema,
    Error: ErrorSchema,
    ErrorResponse: ErrorResponseSchema,
    MarkNotificationsRequest: MarkNotificationsRequestSchema,
    MarkNotificationsResponse: MarkNotificationsResponseSchema,
    NextPage: NextPageSchema,
    NotificationBase: NotificationBaseSchema,
    NotificationCompact: NotificationCompactSchema,
    NotificationResponse: NotificationResponseSchema,
    StoryCompact: StoryCompactSchema,
    TeamCompact: TeamCompactSchema,
    TeamMembershipCompact: TeamMembershipCompactSchema,
    UserBaseResponse: UserBaseResponseSchema,
    UserCompact: UserCompactSchema,
    UserResponse: UserResponseSchema,
    UserTaskListCompact: UserTaskListCompactSchema,
    UserUpdateRequest: UserUpdateRequestSchema,
    WorkspaceCompact: WorkspaceCompactSchema,
    WorkspaceMembershipCompact: WorkspaceMembershipCompactSchema,
  })
  .get('/users/:user_gid/notifications', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: UsersModel.getNotificationsForUserParams,
    query: UsersModel.getNotificationsForUserQuery,
    response: {
      200: UsersModel.getNotificationsForUserResponse200,
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
      500: 'ErrorResponse',
    },
    detail: {
      tags: ['Notifications'],
      summary: 'Get notifications for a user',
      description:
        '<b>Required scope: </b><code>notifications:read</code>\n\nReturns a paginated collection of active, unarchived notifications for the current user in newest-first Inbox order. A user may only list their own notifications. The default page size is 50 notifications.',
      operationId: 'getNotificationsForUser',
      security: [{ personalAccessToken: [] }, { oauth2: ['notifications:read'] }],
    },
  })
  .post('/users/:user_gid/notifications/markRead', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: UsersModel.markNotificationsReadForUserParams,
    query: UsersModel.markNotificationsReadForUserQuery,
    body: UsersModel.markNotificationsReadForUserBody,
    response: {
      200: UsersModel.markNotificationsReadForUserResponse200,
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
      500: 'ErrorResponse',
    },
    detail: {
      tags: ['Notifications'],
      summary: 'Mark notifications as read',
      description:
        "<b>Required scope: </b><code>notifications:write</code>\n\nMarks only the given notifications as read for the authenticated user. A user may only mark their own notifications. GIDs that don't exist, don't belong to the caller, or have been deleted are reported in failed_gids rather than failing the whole request.",
      operationId: 'markNotificationsReadForUser',
      security: [{ personalAccessToken: [] }, { oauth2: ['notifications:write'] }],
    },
  })
  .post('/users/:user_gid/notifications/markUnread', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: UsersModel.markNotificationsUnreadForUserParams,
    query: UsersModel.markNotificationsUnreadForUserQuery,
    body: UsersModel.markNotificationsUnreadForUserBody,
    response: {
      200: UsersModel.markNotificationsUnreadForUserResponse200,
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
      500: 'ErrorResponse',
    },
    detail: {
      tags: ['Notifications'],
      summary: 'Mark notifications as unread',
      description:
        "<b>Required scope: </b><code>notifications:write</code>\n\nMarks only the given notifications as unread for the authenticated user. A notification that is archived is also unarchived and moves to the top of Inbox, matching the Inbox UI's unarchive action. Notifications already in Inbox keep their existing position. A user may only mark their own notifications. GIDs that don't exist, don't belong to the caller, or have been deleted are reported in failed_gids rather than failing the whole request.",
      operationId: 'markNotificationsUnreadForUser',
      security: [{ personalAccessToken: [] }, { oauth2: ['notifications:write'] }],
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
      description:
        '<b>Required scope: </b><code>team_memberships:read</code>\n\nReturns the compact team membership records for the user.',
      operationId: 'getTeamMembershipsForUser',
      security: [{ personalAccessToken: [] }, { oauth2: ['team_memberships:read'] }],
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
      description:
        '<b>Required scope: </b><code>teams:read</code>\n\nReturns the compact records for all teams to which the given user is assigned.',
      operationId: 'getTeamsForUser',
      security: [{ personalAccessToken: [] }, { oauth2: ['teams:read'] }],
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
      description:
        "<b>Required scope: </b><code>tasks:read</code>\n\nReturns the full record for a user's task list.",
      operationId: 'getUserTaskListForUser',
      security: [{ personalAccessToken: [] }, { oauth2: ['tasks:read'] }],
    },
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
        '<b>Required scope: </b><code>users:read</code>\n\nReturns the user records for all users in all workspaces and organizations accessible to the authenticated user. Accepts an optional workspace ID parameter.\nResults are sorted by user ID.',
      operationId: 'getUsers',
      security: [{ personalAccessToken: [] }, { oauth2: ['users:read'] }],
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
      description:
        '<b>Required scope: </b><code>users:read</code>\n\nReturns the full user record for the single user with the provided ID.',
      operationId: 'getUser',
      security: [{ personalAccessToken: [] }, { oauth2: ['users:read'] }],
    },
  })
  .put('/users/:user_gid', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: UsersModel.updateUserParams,
    query: UsersModel.updateUserQuery,
    body: UsersModel.updateUserBody,
    response: {
      200: UsersModel.updateUserResponse200,
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
      500: 'ErrorResponse',
    },
    detail: {
      tags: ['Users'],
      summary: 'Update a user',
      description:
        'A specific, existing user can be updated by making a PUT request on the\nURL for that user. Only the fields provided in the `data` block will be\nupdated; any unspecified fields will remain unchanged.\n\nReturns the complete updated user record.',
      operationId: 'updateUser',
      security: [{ personalAccessToken: [] }, { oauth2: [] }],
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
        "<b>Required scope: </b><code>users:read</code>\n\nReturns all of a user's favorites within a specified workspace and of a given type. The results are ordered exactly as they appear in the user's Asana sidebar in the web application. Note that this endpoint currently only returns favorites for the current user (i.e., the user associated with the authentication token).",
      operationId: 'getFavoritesForUser',
      security: [{ personalAccessToken: [] }, { oauth2: ['users:read'] }],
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
      security: [{ personalAccessToken: [] }, { oauth2: [] }],
    },
  })
