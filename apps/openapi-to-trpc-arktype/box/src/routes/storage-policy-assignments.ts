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
        storage_policy: type({
          type: type("'storage_policy'").describe('The type to assign.'),
          id: type('string').describe('The ID of the storage policy to assign.'),
        }).describe('The storage policy to assign to the user or\nenterprise.'),
        assigned_to: type({
          type: type("'user' | 'enterprise'").describe('The type to assign the policy to.'),
          id: type('string').describe('The ID of the user or enterprise.'),
        }).describe('The user or enterprise to assign the storage\npolicy to.'),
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
          type: type("'storage_policy'").describe('The type to assign.'),
          id: type('string').describe('The ID of the storage policy to assign.'),
        }).describe('The storage policy to assign to the user or\nenterprise.'),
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
