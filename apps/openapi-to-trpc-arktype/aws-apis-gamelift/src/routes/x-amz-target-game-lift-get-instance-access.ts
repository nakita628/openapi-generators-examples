import { initTRPC, TRPCError } from '@trpc/server'
import { GetInstanceAccessInputSchema, GetInstanceAccessOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetGameLiftGetInstanceAccessRouter = t.router({
  postXAmzTargetGameLiftGetInstanceAccess: t.procedure
    .input(GetInstanceAccessInputSchema)
    .output(GetInstanceAccessOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
