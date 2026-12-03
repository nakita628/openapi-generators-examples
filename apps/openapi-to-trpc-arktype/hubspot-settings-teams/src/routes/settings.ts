import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  BatchResponseTeamMemberResponseSchema,
  CollectionResponseTeamMemberResponseForwardPagingSchema,
  CollectionResponseTeamResponseForwardPagingSchema,
  TeamCreateRequestSchema,
  TeamMemberAssignmentSchema,
  TeamMemberResponseSchema,
  TeamResponseSchema,
} from '../components'

const t = initTRPC.create()

export const settingsRouter = t.router({
  getSettingsTeams202609: t.procedure
    .input(
      type({
        'after?': 'string',
        'limit?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
      }),
    )
    .output(CollectionResponseTeamResponseForwardPagingSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSettingsTeams202609: t.procedure
    .input(TeamCreateRequestSchema)
    .output(TeamResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSettingsTeams202609TeamId: t.procedure
    .input(type({ teamId: 'string' }))
    .output(TeamResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSettingsTeams202609TeamId: t.procedure.input(type({ teamId: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchSettingsTeams202609TeamId: t.procedure
    .input(
      type({
        teamId: 'string',
        name: type({}).describe('An object representing the new name for the team.'),
        parentTeamId: type({}).describe(
          'An object representing the ID of the parent team to which this team will be associated.',
        ),
      }),
    )
    .output(TeamResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSettingsTeams202609TeamIdMembers: t.procedure
    .input(
      type({
        teamId: 'string',
        'after?': 'string',
        'limit?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
      }),
    )
    .output(CollectionResponseTeamMemberResponseForwardPagingSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSettingsTeams202609TeamIdMembers: t.procedure
    .input(
      type({
        teamId: 'string',
        type: type("'DEFAULT' | 'EXTRA'").describe(
          "The type of team member assignment. It is a string and can be either 'DEFAULT' or 'EXTRA'.",
        ),
        userId: type('string').describe(
          'The unique identifier for the user being assigned to the team. It is a string.',
        ),
      }),
    )
    .output(TeamMemberResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSettingsTeams202609TeamIdMembersBatch: t.procedure
    .input(
      type({
        teamId: 'string',
        inputs: type(TeamMemberAssignmentSchema)
          .array()
          .describe(
            "An array of team member assignments, where each item specifies the details of a team member to be assigned. Each item is of type 'TeamMemberAssignment'.",
          ),
      }),
    )
    .output(BatchResponseTeamMemberResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSettingsTeams202609TeamIdMembersUserId: t.procedure
    .input(type({ teamId: 'string', userId: 'string', 'type?': "'DEFAULT' | 'EXTRA'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
