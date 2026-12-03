import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { StoragePolicyAssignmentSchema, StoragePolicyAssignmentsSchema } from '../components'

const t = initTRPC.create()

export const storagePolicyAssignmentsRouter = t.router({
  getStoragePolicyAssignments: t.procedure
    .input(
      type({
        'marker?': 'string',
        resolved_for_type: "'user' | 'enterprise'",
        resolved_for_id: 'string',
      }),
    )
    .output(StoragePolicyAssignmentsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postStoragePolicyAssignments: t.procedure
    .input(
      type({
        assigned_to: type({
          id: type('string').describe('The ID of the user or enterprise'),
          type: type("'user' | 'enterprise'").describe('The type to assign the policy to.'),
        }).describe('The user or enterprise to assign the storage\npolicy to.'),
        storage_policy: type({
          id: type('string').describe('The ID of the storage policy to assign.'),
          type: type("'storage_policy'").describe('The type to assign.'),
        }).describe('The storage policy to assign to the user or\nenterprise'),
      }),
    )
    .output(StoragePolicyAssignmentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStoragePolicyAssignmentsStoragePolicyAssignmentId: t.procedure
    .input(type({ storage_policy_assignment_id: 'string' }))
    .output(StoragePolicyAssignmentSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putStoragePolicyAssignmentsStoragePolicyAssignmentId: t.procedure
    .input(
      type({
        storage_policy_assignment_id: 'string',
        storage_policy: type({
          id: type('string').describe('The ID of the storage policy to assign.'),
          type: type("'storage_policy'").describe('The type to assign.'),
        }).describe('The storage policy to assign to the user or\nenterprise'),
      }),
    )
    .output(StoragePolicyAssignmentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteStoragePolicyAssignmentsStoragePolicyAssignmentId: t.procedure
    .input(type({ storage_policy_assignment_id: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
