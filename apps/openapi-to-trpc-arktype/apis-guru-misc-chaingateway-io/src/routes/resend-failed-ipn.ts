import { initTRPC, TRPCError } from '@trpc/server'
import { ResendFailedIPNRequestSchema, ResendFailedIPNSchema } from '../components'

const t = initTRPC.create()

export const resendFailedIPNRouter = t.router({
  postResendFailedIPN: t.procedure
    .input(ResendFailedIPNRequestSchema)
    .output(ResendFailedIPNSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
