import { t, type UnwrapSchema } from 'elysia'
import {
  EmptyResponseSchema,
  ProjectCompactSchema,
  ProjectRequestSchema,
  ProjectResponseSchema,
  ProjectTemplateCompactSchema,
  TeamAddUserRequestSchema,
  TeamMembershipCompactSchema,
  TeamRemoveUserRequestSchema,
  TeamRequestSchema,
  TeamResponseSchema,
  UserCompactSchema,
} from '../../components/schemas'

export const TeamsModel = {
  updateTeamQuery: t.Object({
    opt_pretty: t.Optional(t.Boolean()),
    opt_fields: t.Optional(t.Array(t.String())),
    limit: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    offset: t.Optional(t.String()),
  }),
  updateTeamBody: t.Object({ data: t.Optional(TeamRequestSchema) }),
  updateTeamResponse200: t.Object({ data: t.Optional(TeamResponseSchema) }),
  createTeamQuery: t.Object({
    opt_pretty: t.Optional(t.Boolean()),
    opt_fields: t.Optional(t.Array(t.String())),
    limit: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    offset: t.Optional(t.String()),
  }),
  createTeamBody: t.Object({ data: t.Optional(TeamRequestSchema) }),
  createTeamResponse201: t.Object({ data: t.Optional(TeamResponseSchema) }),
  getTeamParams: t.Object({ team_gid: t.String() }),
  getTeamQuery: t.Object({
    opt_pretty: t.Optional(t.Boolean()),
    opt_fields: t.Optional(t.Array(t.String())),
    limit: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    offset: t.Optional(t.String()),
  }),
  getTeamResponse200: t.Object({ data: t.Optional(TeamResponseSchema) }),
  addUserForTeamParams: t.Object({ team_gid: t.String() }),
  addUserForTeamQuery: t.Object({
    opt_pretty: t.Optional(t.Boolean()),
    opt_fields: t.Optional(t.Array(t.String())),
  }),
  addUserForTeamBody: t.Object({ data: t.Optional(TeamAddUserRequestSchema) }),
  addUserForTeamResponse200: t.Object({ data: t.Optional(TeamMembershipCompactSchema) }),
  getProjectTemplatesForTeamParams: t.Object({ team_gid: t.String() }),
  getProjectTemplatesForTeamQuery: t.Object({
    opt_pretty: t.Optional(t.Boolean()),
    opt_fields: t.Optional(t.Array(t.String())),
    limit: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    offset: t.Optional(t.String()),
  }),
  getProjectTemplatesForTeamResponse200: t.Object({
    data: t.Optional(t.Array(ProjectTemplateCompactSchema)),
  }),
  getProjectsForTeamParams: t.Object({ team_gid: t.String() }),
  getProjectsForTeamQuery: t.Object({
    opt_pretty: t.Optional(t.Boolean()),
    opt_fields: t.Optional(t.Array(t.String())),
    limit: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    offset: t.Optional(t.String()),
    archived: t.Optional(t.Boolean()),
  }),
  getProjectsForTeamResponse200: t.Object({ data: t.Optional(t.Array(ProjectCompactSchema)) }),
  createProjectForTeamParams: t.Object({ team_gid: t.String() }),
  createProjectForTeamQuery: t.Object({
    opt_pretty: t.Optional(t.Boolean()),
    opt_fields: t.Optional(t.Array(t.String())),
  }),
  createProjectForTeamBody: t.Object({ data: t.Optional(ProjectRequestSchema) }),
  createProjectForTeamResponse201: t.Object({ data: t.Optional(ProjectResponseSchema) }),
  removeUserForTeamParams: t.Object({ team_gid: t.String() }),
  removeUserForTeamQuery: t.Object({
    opt_pretty: t.Optional(t.Boolean()),
    opt_fields: t.Optional(t.Array(t.String())),
  }),
  removeUserForTeamBody: t.Object({ data: t.Optional(TeamRemoveUserRequestSchema) }),
  removeUserForTeamResponse204: t.Object({ data: t.Optional(EmptyResponseSchema) }),
  getTeamMembershipsForTeamParams: t.Object({ team_gid: t.String() }),
  getTeamMembershipsForTeamQuery: t.Object({
    opt_pretty: t.Optional(t.Boolean()),
    opt_fields: t.Optional(t.Array(t.String())),
    limit: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    offset: t.Optional(t.String()),
  }),
  getTeamMembershipsForTeamResponse200: t.Object({
    data: t.Optional(t.Array(TeamMembershipCompactSchema)),
  }),
  getUsersForTeamParams: t.Object({ team_gid: t.String() }),
  getUsersForTeamQuery: t.Object({
    opt_pretty: t.Optional(t.Boolean()),
    opt_fields: t.Optional(t.Array(t.String())),
    offset: t.Optional(t.String()),
  }),
  getUsersForTeamResponse200: t.Object({ data: t.Optional(t.Array(UserCompactSchema)) }),
} as const

export type TeamsModel = { [k in keyof typeof TeamsModel]: UnwrapSchema<(typeof TeamsModel)[k]> }
