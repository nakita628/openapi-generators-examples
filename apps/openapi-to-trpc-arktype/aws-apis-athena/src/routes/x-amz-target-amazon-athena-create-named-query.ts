import { initTRPC, TRPCError } from '@trpc/server'
import { CreateNamedQueryInputSchema, CreateNamedQueryOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonAthenaCreateNamedQueryRouter = t.router({
  postXAmzTargetAmazonAthenaCreateNamedQuery: t.procedure
    .input(CreateNamedQueryInputSchema)
    .output(CreateNamedQueryOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
