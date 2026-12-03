import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  AllocationRequestSchema,
  AllocationResponseSchema,
  EmptyResponseSchema,
  NextPageSchema,
} from '../components'

const t = initTRPC.create()

export const allocationsRouter = t.router({
  getAllocationsAllocationGid: t.procedure
    .input(
      type({
        allocation_gid: 'string',
        'opt_pretty?': 'boolean',
        'opt_fields?': type(
          "'assignee' | 'assignee.name' | 'created_by' | 'created_by.name' | 'effort' | 'effort.type' | 'effort.value' | 'end_date' | 'parent' | 'parent.name' | 'parent.resource_subtype' | 'resource_subtype' | 'start_date'",
        ).array(),
      }),
    )
    .output(type({ 'data?': AllocationResponseSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAllocationsAllocationGid: t.procedure
    .input(
      type({
        allocation_gid: 'string',
        'opt_pretty?': 'boolean',
        'opt_fields?': type(
          "'assignee' | 'assignee.name' | 'created_by' | 'created_by.name' | 'effort' | 'effort.type' | 'effort.value' | 'end_date' | 'parent' | 'parent.name' | 'parent.resource_subtype' | 'resource_subtype' | 'start_date'",
        ).array(),
        'data?': AllocationRequestSchema,
      }),
    )
    .output(type({ 'data?': AllocationResponseSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAllocationsAllocationGid: t.procedure
    .input(type({ allocation_gid: 'string', 'opt_pretty?': 'boolean' }))
    .output(type({ 'data?': EmptyResponseSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAllocations: t.procedure
    .input(
      type({
        'opt_pretty?': 'boolean',
        'parent?': 'string',
        'assignee?': 'string',
        'workspace?': 'string',
        'limit?': 'number.integer >= 1 & number.integer <= 100',
        'offset?': 'string',
        'opt_fields?': type(
          "'assignee' | 'assignee.name' | 'created_by' | 'created_by.name' | 'effort' | 'effort.type' | 'effort.value' | 'end_date' | 'offset' | 'parent' | 'parent.name' | 'parent.resource_subtype' | 'path' | 'resource_subtype' | 'start_date' | 'uri'",
        ).array(),
      }),
    )
    .output(type({ 'data?': type(AllocationResponseSchema).array(), 'next_page?': NextPageSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAllocations: t.procedure
    .input(
      type({
        'opt_pretty?': 'boolean',
        'opt_fields?': type(
          "'assignee' | 'assignee.name' | 'created_by' | 'created_by.name' | 'effort' | 'effort.type' | 'effort.value' | 'end_date' | 'parent' | 'parent.name' | 'parent.resource_subtype' | 'resource_subtype' | 'start_date'",
        ).array(),
        'data?': type(AllocationRequestSchema).and(
          type({
            assignee: 'unknown',
            end_date: 'unknown',
            parent: 'unknown',
            start_date: 'unknown',
          }),
        ),
      }),
    )
    .output(type({ 'data?': AllocationResponseSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
