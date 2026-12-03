import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  CreateGroupRequestBodySchema,
  GroupInviteResponseSchema,
  GroupResponseSchema,
  GroupsResponseSchema,
} from '../components'

const t = initTRPC.create()

export const groupsRouter = t.router({
  getGroups: t.procedure.output(GroupsResponseSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postGroups: t.procedure
    .input(CreateGroupRequestBodySchema)
    .output(GroupsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGroupsGroupId: t.procedure
    .input(type({ GroupId: 'string' }))
    .output(GroupResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putGroupsGroupId: t.procedure
    .input(type({ GroupId: 'string', subject: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteGroupsGroupIdAdmins: t.procedure
    .input(
      type({
        GroupId: 'string',
        wa_ids: type('string[]').describe(
          'The WhatsApp IDs of the people to be added or removed as group admins',
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchGroupsGroupIdAdmins: t.procedure
    .input(
      type({
        GroupId: 'string',
        wa_ids: type('string[]').describe(
          'The WhatsApp IDs of the people to be added or removed as group admins',
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGroupsGroupIdIcon: t.procedure.input(type({ GroupId: 'string' })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postGroupsGroupIdIcon: t.procedure.input(type({ GroupId: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  deleteGroupsGroupIdIcon: t.procedure.input(type({ GroupId: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getGroupsGroupIdInvite: t.procedure
    .input(type({ GroupId: 'string' }))
    .output(GroupInviteResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteGroupsGroupIdInvite: t.procedure.input(type({ GroupId: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postGroupsGroupIdLeave: t.procedure.input(type({ GroupId: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  deleteGroupsGroupIdParticipants: t.procedure
    .input(type({ GroupId: 'string', wa_ids: type('string[]').describe('') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
