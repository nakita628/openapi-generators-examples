import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { ListDataCatalogsOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonAthenaListDataCatalogsRouter = t.router({
  postXAmzTargetAmazonAthenaListDataCatalogs: t.procedure
    .input(type({ 'MaxResults?': 'string', 'NextToken?': 'string' }))
    .output(ListDataCatalogsOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
