import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { MembershipSchema } from '../components'

const t = initTRPC.create()

export const membershipsRouter = t.router({
  getMembershipsId: t.procedure
    .input(type({ id: 'string.uuid', 'include?': 'string[]' }))
    .output(MembershipSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMembershipsId: t.procedure
    .input(type({ id: 'string.uuid', 'include?': 'string[]', 'role?': 'string[]' }))
    .output(MembershipSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteMembershipsId: t.procedure.input(type({ id: 'string.uuid' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
