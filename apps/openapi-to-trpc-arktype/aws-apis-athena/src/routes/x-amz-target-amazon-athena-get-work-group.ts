import { initTRPC, TRPCError } from '@trpc/server'
import { GetWorkGroupInputSchema, GetWorkGroupOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonAthenaGetWorkGroupRouter = t.router({
  postXAmzTargetAmazonAthenaGetWorkGroup: t.procedure
    .input(GetWorkGroupInputSchema)
    .output(GetWorkGroupOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
