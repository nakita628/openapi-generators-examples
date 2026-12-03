import { initTRPC, TRPCError } from '@trpc/server'
import {
  AssociatePrincipalWithPortfolioInputSchema,
  AssociatePrincipalWithPortfolioOutputSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWS242ServiceCatalogServiceAssociatePrincipalWithPortfolioRouter = t.router({
  postXAmzTargetAWS242ServiceCatalogServiceAssociatePrincipalWithPortfolio: t.procedure
    .input(AssociatePrincipalWithPortfolioInputSchema)
    .output(AssociatePrincipalWithPortfolioOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
