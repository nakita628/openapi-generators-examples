import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { RoleAssignmentRequestSchema, RoleAssignmentSchema } from '../components'

const t = initTRPC.create()

export const roleAssignmentsRouter = t.router({
  getRoleAssignments: t.procedure
    .input(type({ 'id?': 'string[]', 'contact?': 'string', 'role?': 'string' }))
    .output(type(RoleAssignmentSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRoleAssignments: t.procedure
    .input(RoleAssignmentRequestSchema)
    .output(RoleAssignmentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRoleAssignmentsAssignmentId: t.procedure
    .input(type({ assignment_id: type('string').describe('') }))
    .output(RoleAssignmentSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRoleAssignmentsAssignmentId: t.procedure
    .input(type({ assignment_id: type('string').describe('') }))
    .output(RoleAssignmentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
