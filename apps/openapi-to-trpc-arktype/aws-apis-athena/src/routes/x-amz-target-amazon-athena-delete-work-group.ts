import { initTRPC, TRPCError } from '@trpc/server'
import { DeleteWorkGroupInputSchema, DeleteWorkGroupOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonAthenaDeleteWorkGroupRouter = t.router({
  postXAmzTargetAmazonAthenaDeleteWorkGroup: t.procedure
    .input(DeleteWorkGroupInputSchema)
    .output(DeleteWorkGroupOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
