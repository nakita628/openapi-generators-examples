import { initTRPC, TRPCError } from '@trpc/server'
import {
  DisassociateBudgetFromResourceInputSchema,
  DisassociateBudgetFromResourceOutputSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWS242ServiceCatalogServiceDisassociateBudgetFromResourceRouter = t.router({
  postXAmzTargetAWS242ServiceCatalogServiceDisassociateBudgetFromResource: t.procedure
    .input(DisassociateBudgetFromResourceInputSchema)
    .output(DisassociateBudgetFromResourceOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
