import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  ApplicationRequestSchema,
  ApplicationSchema,
  GroupMembershipCriteriaSchema,
  PagedListResponseSchema,
  TierListResponseSchema,
  TierSchema,
} from '../components'

const t = initTRPC.create()

export const groupsRouter = t.router({
  getGroupsApplications: t.procedure
    .input(
      type({
        'size?': 'number',
        'cursor?': 'string',
        'start_time?': 'number',
        'end_time?': 'number',
      }),
    )
    .output(PagedListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postGroupsApplications: t.procedure
    .input(ApplicationRequestSchema)
    .output(ApplicationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGroupsApplicationsId: t.procedure
    .input(type({ id: 'string' }))
    .output(ApplicationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteGroupsApplicationsId: t.procedure.input(type({ id: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getGroupsApplicationsIdTiers: t.procedure
    .input(type({ id: 'string' }))
    .output(TierListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postGroupsApplicationsIdTiers: t.procedure
    .input(
      type({
        id: 'string',
        'group_membership_criteria?': type(GroupMembershipCriteriaSchema).array(),
        'name?': 'string',
      }),
    )
    .output(TierSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGroupsApplicationsIdTiersTierId: t.procedure
    .input(type({ id: 'string', 'tier-id': 'string' }))
    .output(TierSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteGroupsApplicationsIdTiersTierId: t.procedure
    .input(type({ id: 'string', 'tier-id': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGroupsTiersTierId: t.procedure
    .input(type({ 'tier-id': 'string' }))
    .output(TierSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
