import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { ListDatasetsResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonForecastListDatasetsRouter = t.router({
  postXAmzTargetAmazonForecastListDatasets: t.procedure
    .input(type({ 'MaxResults?': 'string', 'NextToken?': 'string' }))
    .output(ListDatasetsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
