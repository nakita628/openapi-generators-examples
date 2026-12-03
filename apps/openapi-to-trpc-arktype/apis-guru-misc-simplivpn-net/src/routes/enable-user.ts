import { initTRPC, TRPCError } from '@trpc/server'
import { EnableUserSchema } from '../components'

const t = initTRPC.create()

export const enableUserRouter = t.router({
  postEnableUser: t.procedure.input(EnableUserSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
