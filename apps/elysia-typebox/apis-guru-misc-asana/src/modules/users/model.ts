import { t, type UnwrapSchema } from 'elysia'
import {
  AsanaNamedResourceSchema,
  TeamCompactSchema,
  TeamMembershipCompactSchema,
  UserCompactSchema,
  UserResponseSchema,
  UserTaskListCompactSchema,
  WorkspaceMembershipCompactSchema,
} from '../../components/schemas'

export const UsersModel = {
  getUsersQuery: t.Object({
    workspace: t.Optional(t.String()),
    team: t.Optional(t.String()),
    opt_pretty: t.Optional(t.Boolean()),
    opt_fields: t.Optional(t.Array(t.String())),
    limit: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    offset: t.Optional(t.String()),
  }),
  getUsersResponse200: t.Object({ data: t.Optional(t.Array(UserCompactSchema)) }),
  getUserParams: t.Object({ user_gid: t.String() }),
  getUserQuery: t.Object({
    opt_pretty: t.Optional(t.Boolean()),
    opt_fields: t.Optional(t.Array(t.String())),
  }),
  getUserResponse200: t.Object({ data: t.Optional(UserResponseSchema) }),
  getFavoritesForUserParams: t.Object({ user_gid: t.String() }),
  getFavoritesForUserQuery: t.Object({
    opt_pretty: t.Optional(t.Boolean()),
    opt_fields: t.Optional(t.Array(t.String())),
    resource_type: t.UnionEnum(
      ['portfolio', 'project', 'tag', 'task', 'user', 'project_template'],
      { default: 'project' },
    ),
    workspace: t.String(),
  }),
  getFavoritesForUserResponse200: t.Object({ data: t.Optional(t.Array(AsanaNamedResourceSchema)) }),
  getTeamMembershipsForUserParams: t.Object({ user_gid: t.String() }),
  getTeamMembershipsForUserQuery: t.Object({
    opt_pretty: t.Optional(t.Boolean()),
    opt_fields: t.Optional(t.Array(t.String())),
    limit: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    offset: t.Optional(t.String()),
    workspace: t.String(),
  }),
  getTeamMembershipsForUserResponse200: t.Object({
    data: t.Optional(t.Array(TeamMembershipCompactSchema)),
  }),
  getTeamsForUserParams: t.Object({ user_gid: t.String() }),
  getTeamsForUserQuery: t.Object({
    opt_pretty: t.Optional(t.Boolean()),
    opt_fields: t.Optional(t.Array(t.String())),
    limit: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    offset: t.Optional(t.String()),
    organization: t.String(),
  }),
  getTeamsForUserResponse200: t.Object({ data: t.Optional(t.Array(TeamCompactSchema)) }),
  getUserTaskListForUserParams: t.Object({ user_gid: t.String() }),
  getUserTaskListForUserQuery: t.Object({
    opt_pretty: t.Optional(t.Boolean()),
    opt_fields: t.Optional(t.Array(t.String())),
    workspace: t.String(),
  }),
  getUserTaskListForUserResponse200: t.Object({ data: t.Optional(UserTaskListCompactSchema) }),
  getWorkspaceMembershipsForUserParams: t.Object({ user_gid: t.String() }),
  getWorkspaceMembershipsForUserQuery: t.Object({
    opt_pretty: t.Optional(t.Boolean()),
    opt_fields: t.Optional(t.Array(t.String())),
    limit: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    offset: t.Optional(t.String()),
  }),
  getWorkspaceMembershipsForUserResponse200: t.Object({
    data: t.Optional(t.Array(WorkspaceMembershipCompactSchema)),
  }),
} as const

export type UsersModel = { [k in keyof typeof UsersModel]: UnwrapSchema<(typeof UsersModel)[k]> }
