import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  MembershipListSchema,
  MembershipSchema,
  PreferencesSchema,
  TeamListSchema,
  TeamSchema,
} from '../components'

const t = initTRPC.create()

export const teamsRouter = t.router({
  getTeams: t.procedure
    .input(type({ 'queries?': 'string[]', 'search?': 'string' }))
    .output(TeamListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTeams: t.procedure
    .input(
      type({
        teamId: type('string').describe(
          "Team ID. Choose a custom ID or generate a random ID with `ID.unique()`. Valid chars are a-z, A-Z, 0-9, period, hyphen, and underscore. Can't start with a special char. Max length is 36 chars.",
        ),
        name: type('string').describe('Team name. Max length: 128 chars.'),
        'roles?': type('string[]').describe(
          'Array of strings. Use this param to set the roles in the team for the user who created it. The default role is **owner**. A role can be any string. Learn more about [roles and permissions](https://appwrite.io/docs/permissions). Maximum of 100 roles are allowed, each 32 characters long.',
        ),
      }),
    )
    .output(TeamSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamsTeamId: t.procedure
    .input(type({ teamId: 'string' }))
    .output(TeamSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putTeamsTeamId: t.procedure
    .input(
      type({
        teamId: 'string',
        name: type('string').describe('New team name. Max length: 128 chars.'),
      }),
    )
    .output(TeamSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteTeamsTeamId: t.procedure.input(type({ teamId: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getTeamsTeamIdMemberships: t.procedure
    .input(type({ teamId: 'string', 'queries?': 'string[]', 'search?': 'string' }))
    .output(MembershipListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTeamsTeamIdMemberships: t.procedure
    .input(
      type({
        teamId: 'string',
        'email?': type('string').describe('Email of the new team member.'),
        'userId?': type('string').describe('ID of the user to be added to a team.'),
        'phone?': type('string').describe(
          "Phone number. Format this number with a leading '+' and a country code, e.g., +16175551212.",
        ),
        roles: type('string[]').describe(
          'Array of strings. Use this param to set the user roles in the team. A role can be any string. Learn more about [roles and permissions](https://appwrite.io/docs/permissions). Maximum of 100 roles are allowed, each 32 characters long.',
        ),
        'url?': type('string').describe(
          'URL to redirect the user back to your app from the invitation email. This parameter is not required when an API key is supplied. Only URLs from hostnames in your project platform list are allowed. This requirement helps to prevent an [open redirect](https://cheatsheetseries.owasp.org/cheatsheets/Unvalidated_Redirects_and_Forwards_Cheat_Sheet.html) attack against your project API.',
        ),
        'name?': type('string').describe('Name of the new team member. Max length: 128 chars.'),
      }),
    )
    .output(MembershipSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamsTeamIdMembershipsMembershipId: t.procedure
    .input(type({ teamId: 'string', membershipId: 'string' }))
    .output(MembershipSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteTeamsTeamIdMembershipsMembershipId: t.procedure
    .input(type({ teamId: 'string', membershipId: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchTeamsTeamIdMembershipsMembershipId: t.procedure
    .input(
      type({
        teamId: 'string',
        membershipId: 'string',
        roles: type('string[]').describe(
          "An array of strings. Use this param to set the user's roles in the team. A role can be any string. Learn more about [roles and permissions](https://appwrite.io/docs/permissions). Maximum of 100 roles are allowed, each 32 characters long.",
        ),
      }),
    )
    .output(MembershipSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchTeamsTeamIdMembershipsMembershipIdStatus: t.procedure
    .input(
      type({
        teamId: 'string',
        membershipId: 'string',
        userId: type('string').describe('User ID.'),
        secret: type('string').describe('Secret key.'),
      }),
    )
    .output(MembershipSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamsTeamIdPrefs: t.procedure
    .input(type({ teamId: 'string' }))
    .output(PreferencesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putTeamsTeamIdPrefs: t.procedure
    .input(type({ teamId: 'string', prefs: type({}).describe('Prefs key-value JSON object.') }))
    .output(PreferencesSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
