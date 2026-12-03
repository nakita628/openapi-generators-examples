import { initTRPC, TRPCError } from '@trpc/server'
import {
  DescribePortfolioShareStatusInputSchema,
  DescribePortfolioShareStatusOutputSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWS242ServiceCatalogServiceDescribePortfolioShareStatusRouter = t.router({
  postXAmzTargetAWS242ServiceCatalogServiceDescribePortfolioShareStatus: t.procedure
    .input(DescribePortfolioShareStatusInputSchema)
    .output(DescribePortfolioShareStatusOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
