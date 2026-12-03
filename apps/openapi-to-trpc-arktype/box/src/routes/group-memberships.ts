import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { GroupMembershipSchema } from '../components'

const t = initTRPC.create()

export const groupMembershipsRouter = t.router({
  postGroupMemberships: t.procedure
    .input(
      type({
        'fields?': 'string[]',
        user: type({
          id: type('string').describe('The ID of the user to add to the group.'),
        }).describe('The user to add to the group.'),
        group: type({
          id: type('string').describe('The ID of the group to add the user to.'),
        }).describe('The group to add the user to.'),
        'role?': type("'member' | 'admin'").describe('The role of the user in the group.'),
        'configurable_permissions?': type(
          type({ '[string]': type('boolean').describe('A key value pair of custom permissions.') }),
        )
          .or('null')
          .describe(
            'Custom configuration for the permissions an admin\nif a group will receive. This option has no effect\non members with a role of `member`.\n\nSetting these permissions overwrites the default\naccess levels of an admin.\n\nSpecifying a value of `null` for this object will disable\nall configurable permissions. Specifying permissions will set\nthem accordingly, omitted permissions will be enabled by default.',
          ),
      }),
    )
    .output(GroupMembershipSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGroupMembershipsGroupMembershipId: t.procedure
    .input(type({ group_membership_id: 'string', 'fields?': 'string[]' }))
    .output(GroupMembershipSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putGroupMembershipsGroupMembershipId: t.procedure
    .input(
      type({
        group_membership_id: 'string',
        'fields?': 'string[]',
        'role?': type("'member' | 'admin'").describe('The role of the user in the group.'),
        'configurable_permissions?': type(
          type({ '[string]': type('boolean').describe('A key value pair of custom permissions.') }),
        )
          .or('null')
          .describe(
            'Custom configuration for the permissions an admin\nif a group will receive. This option has no effect\non members with a role of `member`.\n\nSetting these permissions overwrites the default\naccess levels of an admin.\n\nSpecifying a value of `null` for this object will disable\nall configurable permissions. Specifying permissions will set\nthem accordingly, omitted permissions will be enabled by default.',
          ),
      }),
    )
    .output(GroupMembershipSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteGroupMembershipsGroupMembershipId: t.procedure
    .input(type({ group_membership_id: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
