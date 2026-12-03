import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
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
} from '../components'

const t = initTRPC.create()

export const teamsRouter = t.router({
  putTeams: t.procedure
    .input(
      type({
        'opt_pretty?': 'boolean',
        'opt_fields?': 'string[]',
        'limit?': 'number.integer',
        'offset?': 'string',
        'data?': TeamRequestSchema,
      }),
    )
    .output(type({ 'data?': TeamResponseSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTeams: t.procedure
    .input(
      type({
        'opt_pretty?': 'boolean',
        'opt_fields?': 'string[]',
        'limit?': 'number.integer',
        'offset?': 'string',
        'data?': TeamRequestSchema,
      }),
    )
    .output(type({ 'data?': TeamResponseSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamsTeamGid: t.procedure
    .input(
      type({
        team_gid: 'string',
        'opt_pretty?': 'boolean',
        'opt_fields?': 'string[]',
        'limit?': 'number.integer',
        'offset?': 'string',
      }),
    )
    .output(type({ 'data?': TeamResponseSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTeamsTeamGidAddUser: t.procedure
    .input(
      type({
        team_gid: 'string',
        'opt_pretty?': 'boolean',
        'opt_fields?': 'string[]',
        'data?': TeamAddUserRequestSchema,
      }),
    )
    .output(type({ 'data?': TeamMembershipCompactSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamsTeamGidProjectTemplates: t.procedure
    .input(
      type({
        team_gid: 'string',
        'opt_pretty?': 'boolean',
        'opt_fields?': 'string[]',
        'limit?': 'number.integer',
        'offset?': 'string',
      }),
    )
    .output(type({ 'data?': type(ProjectTemplateCompactSchema).array() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamsTeamGidProjects: t.procedure
    .input(
      type({
        team_gid: 'string',
        'opt_pretty?': 'boolean',
        'opt_fields?': 'string[]',
        'limit?': 'number.integer',
        'offset?': 'string',
        'archived?': 'boolean',
      }),
    )
    .output(type({ 'data?': type(ProjectCompactSchema).array() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTeamsTeamGidProjects: t.procedure
    .input(
      type({
        team_gid: 'string',
        'opt_pretty?': 'boolean',
        'opt_fields?': 'string[]',
        'data?': ProjectRequestSchema,
      }),
    )
    .output(type({ 'data?': ProjectResponseSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTeamsTeamGidRemoveUser: t.procedure
    .input(
      type({
        team_gid: 'string',
        'opt_pretty?': 'boolean',
        'opt_fields?': 'string[]',
        'data?': TeamRemoveUserRequestSchema,
      }),
    )
    .output(type({ 'data?': EmptyResponseSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamsTeamGidTeamMemberships: t.procedure
    .input(
      type({
        team_gid: 'string',
        'opt_pretty?': 'boolean',
        'opt_fields?': 'string[]',
        'limit?': 'number.integer',
        'offset?': 'string',
      }),
    )
    .output(type({ 'data?': type(TeamMembershipCompactSchema).array() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamsTeamGidUsers: t.procedure
    .input(
      type({
        team_gid: 'string',
        'opt_pretty?': 'boolean',
        'opt_fields?': 'string[]',
        'offset?': 'string',
      }),
    )
    .output(type({ 'data?': type(UserCompactSchema).array() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
