import { initTRPC, TRPCError } from '@trpc/server'
import { RolesAssignSchema, RolesOutputSchema, RolesUnAssignSchema } from '../components'

const t = initTRPC.create()

export const rolesRouter = t.router({
  postRolesAssign: t.procedure
    .input(RolesAssignSchema)
    .output(RolesOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRolesUnassign: t.procedure
    .input(RolesUnAssignSchema)
    .output(RolesOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
