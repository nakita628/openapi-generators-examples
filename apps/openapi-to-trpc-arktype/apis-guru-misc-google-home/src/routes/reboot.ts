import { initTRPC, TRPCError } from '@trpc/server'
import { RebootandFactoryResetRequestSchema } from '../components'

const t = initTRPC.create()

export const rebootRouter = t.router({
  postReboot: t.procedure.input(RebootandFactoryResetRequestSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
