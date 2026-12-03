import { initTRPC, TRPCError } from '@trpc/server'
import {
  DisassociatePrincipalFromPortfolioInputSchema,
  DisassociatePrincipalFromPortfolioOutputSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWS242ServiceCatalogServiceDisassociatePrincipalFromPortfolioRouter =
  t.router({
    postXAmzTargetAWS242ServiceCatalogServiceDisassociatePrincipalFromPortfolio: t.procedure
      .input(DisassociatePrincipalFromPortfolioInputSchema)
      .output(DisassociatePrincipalFromPortfolioOutputSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  })
