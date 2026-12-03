import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { TeamMemberSchema } from '../components'

const t = initTRPC.create()

export const teamMembersRouter = t.router({
  getTeamMembers: t.procedure
    .input(
      type({
        'created_before?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'limit?': 'number >= 1 & number <= 1000',
      }),
    )
    .output(type(TeamMemberSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTeamMembers: t.procedure
    .input(
      type({
        email: type('string.email').describe('The email address of the invited member.'),
        role_id: type('string').describe(
          'The ID of the [role](https://developer.revolut.com/docs/api/business#get-roles) to assign to the new member.',
        ),
      }),
    )
    .output(
      type({
        email: type('string.email').describe('The email address of the invited member.'),
        id: type('string').describe('The ID of the invited member.'),
        role_id: type('string').describe(
          'The ID of the [role](https://developer.revolut.com/docs/api/business#get-roles) assigned to the member.',
        ),
        created_at: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('The date and time when the member was created.'),
        updated_at: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('The date and time when the member was last updated.'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamMembersTeamMemberId: t.procedure
    .input(type({ team_member_id: 'string.uuid' }))
    .output(TeamMemberSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteTeamMembersTeamMemberId: t.procedure
    .input(type({ team_member_id: 'string.uuid' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putTeamMembersTeamMemberIdDepartment: t.procedure
    .input(
      type({
        team_member_id: 'string.uuid',
        department_id: type('string.uuid').describe(
          'The ID of the department to assign to the team member.',
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteTeamMembersTeamMemberIdDepartment: t.procedure
    .input(type({ team_member_id: 'string.uuid' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putTeamMembersTeamMemberIdManager: t.procedure
    .input(
      type({
        team_member_id: 'string.uuid',
        manager_id: type('string.uuid').describe(
          'The ID of the manager to assign to the team member.',
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteTeamMembersTeamMemberIdManager: t.procedure
    .input(type({ team_member_id: 'string.uuid' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putTeamMembersTeamMemberIdRole: t.procedure
    .input(
      type({
        team_member_id: 'string.uuid',
        role_id: type('string')
          .narrow((data, ctx) => [...data].length <= 40 || ctx.mustBe('at most 40 characters'))
          .describe(
            'The ID of the role to assign to the team member.\n\nFor default roles (such as `Owner`, `Admin`, `Member`), the ID is the same as the role name.\nFor custom roles, use the UUID returned by the [`GET /roles` operation](#get-roles).',
          ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTeamMembersTeamMemberIdSuspend: t.procedure
    .input(type({ team_member_id: 'string.uuid' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTeamMembersTeamMemberIdUnsuspend: t.procedure
    .input(type({ team_member_id: 'string.uuid' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
