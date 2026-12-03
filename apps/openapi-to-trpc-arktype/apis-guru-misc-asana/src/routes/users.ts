import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  AsanaNamedResourceSchema,
  TeamCompactSchema,
  TeamMembershipCompactSchema,
  UserCompactSchema,
  UserResponseSchema,
  UserTaskListCompactSchema,
  WorkspaceMembershipCompactSchema,
} from '../components'

const t = initTRPC.create()

export const usersRouter = t.router({
  getUsers: t.procedure
    .input(
      type({
        'workspace?': 'string',
        'team?': 'string',
        'opt_pretty?': 'boolean',
        'opt_fields?': 'string[]',
        'limit?': 'number.integer',
        'offset?': 'string',
      }),
    )
    .output(type({ 'data?': type(UserCompactSchema).array() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersUserGid: t.procedure
    .input(type({ user_gid: 'string', 'opt_pretty?': 'boolean', 'opt_fields?': 'string[]' }))
    .output(type({ 'data?': UserResponseSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersUserGidFavorites: t.procedure
    .input(
      type({
        user_gid: 'string',
        'opt_pretty?': 'boolean',
        'opt_fields?': 'string[]',
        resource_type: "'portfolio' | 'project' | 'tag' | 'task' | 'user' | 'project_template'",
        workspace: 'string',
      }),
    )
    .output(type({ 'data?': type(AsanaNamedResourceSchema).array() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersUserGidTeamMemberships: t.procedure
    .input(
      type({
        user_gid: 'string',
        'opt_pretty?': 'boolean',
        'opt_fields?': 'string[]',
        'limit?': 'number.integer',
        'offset?': 'string',
        workspace: 'string',
      }),
    )
    .output(type({ 'data?': type(TeamMembershipCompactSchema).array() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersUserGidTeams: t.procedure
    .input(
      type({
        user_gid: 'string',
        'opt_pretty?': 'boolean',
        'opt_fields?': 'string[]',
        'limit?': 'number.integer',
        'offset?': 'string',
        organization: 'string',
      }),
    )
    .output(type({ 'data?': type(TeamCompactSchema).array() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersUserGidUserTaskList: t.procedure
    .input(
      type({
        user_gid: 'string',
        'opt_pretty?': 'boolean',
        'opt_fields?': 'string[]',
        workspace: 'string',
      }),
    )
    .output(type({ 'data?': UserTaskListCompactSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersUserGidWorkspaceMemberships: t.procedure
    .input(
      type({
        user_gid: 'string',
        'opt_pretty?': 'boolean',
        'opt_fields?': 'string[]',
        'limit?': 'number.integer',
        'offset?': 'string',
      }),
    )
    .output(type({ 'data?': type(WorkspaceMembershipCompactSchema).array() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
