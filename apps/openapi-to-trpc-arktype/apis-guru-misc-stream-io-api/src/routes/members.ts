import { initTRPC, TRPCError } from '@trpc/server'
import { MembersResponseSchema } from '../components'

const t = initTRPC.create()

export const membersRouter = t.router({
  getMembers: t.procedure.output(MembersResponseSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
