import { initTRPC, TRPCError } from '@trpc/server'
import {
  DisableSagemakerServicecatalogPortfolioInputSchema,
  DisableSagemakerServicecatalogPortfolioOutputSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetSageMakerDisableSagemakerServicecatalogPortfolioRouter = t.router({
  postXAmzTargetSageMakerDisableSagemakerServicecatalogPortfolio: t.procedure
    .input(DisableSagemakerServicecatalogPortfolioInputSchema)
    .output(DisableSagemakerServicecatalogPortfolioOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
