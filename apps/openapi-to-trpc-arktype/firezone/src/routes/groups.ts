import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  GroupCreateRequestSchema,
  GroupListResponseSchema,
  GroupResponseSchema,
  MembershipListResponseSchema,
  MembershipResponseSchema,
} from '../components'

const t = initTRPC.create()

export const groupsRouter = t.router({
  getGroups: t.procedure
    .input(
      type({
        'limit?': 'number.integer >= 1 & number.integer <= 100',
        'page_cursor?': 'string',
        'name?': 'string',
        'directory_id?': 'string',
        'entity_type?': 'string',
      }),
    )
    .output(GroupListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postGroups: t.procedure
    .input(GroupCreateRequestSchema)
    .output(GroupResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGroupsGroupIdMemberships: t.procedure
    .input(
      type({
        group_id: 'string',
        'limit?': 'number.integer >= 1 & number.integer <= 100',
        'page_cursor?': 'string',
      }),
    )
    .output(MembershipListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putGroupsGroupIdMemberships: t.procedure
    .input(
      type({
        group_id: 'string',
        memberships: type(type({ 'actor_id?': type('string.uuid').describe('Actor ID') })).array(),
      }),
    )
    .output(MembershipResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchGroupsGroupIdMemberships: t.procedure
    .input(
      type({
        group_id: 'string',
        memberships: type({
          'add?': type(type('string.uuid').describe('Actor ID'))
            .array()
            .describe('Array of Actor IDs'),
          'remove?': type(type('string.uuid').describe('Actor ID'))
            .array()
            .describe('Array of Actor IDs'),
        }),
      }),
    )
    .output(MembershipResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGroupsId: t.procedure
    .input(type({ id: 'string' }))
    .output(GroupResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putGroupsId: t.procedure
    .input(type({ id: 'string', group: type({ 'name?': type('string').describe('Group Name') }) }))
    .output(GroupResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteGroupsId: t.procedure
    .input(type({ id: 'string' }))
    .output(GroupResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchGroupsId: t.procedure
    .input(type({ id: 'string', group: type({ 'name?': type('string').describe('Group Name') }) }))
    .output(GroupResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
