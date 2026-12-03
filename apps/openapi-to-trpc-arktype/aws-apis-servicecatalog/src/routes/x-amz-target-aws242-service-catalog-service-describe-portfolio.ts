import { initTRPC, TRPCError } from '@trpc/server'
import { DescribePortfolioInputSchema, DescribePortfolioOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWS242ServiceCatalogServiceDescribePortfolioRouter = t.router({
  postXAmzTargetAWS242ServiceCatalogServiceDescribePortfolio: t.procedure
    .input(DescribePortfolioInputSchema)
    .output(DescribePortfolioOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
