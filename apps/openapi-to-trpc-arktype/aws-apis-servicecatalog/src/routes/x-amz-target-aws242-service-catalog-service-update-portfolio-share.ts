import { initTRPC, TRPCError } from '@trpc/server'
import { UpdatePortfolioShareInputSchema, UpdatePortfolioShareOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWS242ServiceCatalogServiceUpdatePortfolioShareRouter = t.router({
  postXAmzTargetAWS242ServiceCatalogServiceUpdatePortfolioShare: t.procedure
    .input(UpdatePortfolioShareInputSchema)
    .output(UpdatePortfolioShareOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
