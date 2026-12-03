import { initTRPC, TRPCError } from '@trpc/server'
import { GetNamedQueryInputSchema, GetNamedQueryOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonAthenaGetNamedQueryRouter = t.router({
  postXAmzTargetAmazonAthenaGetNamedQuery: t.procedure
    .input(GetNamedQueryInputSchema)
    .output(GetNamedQueryOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
