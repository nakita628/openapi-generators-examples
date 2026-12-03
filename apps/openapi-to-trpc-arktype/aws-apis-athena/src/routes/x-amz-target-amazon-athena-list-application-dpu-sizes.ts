import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { ListApplicationDPUSizesOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonAthenaListApplicationDPUSizesRouter = t.router({
  postXAmzTargetAmazonAthenaListApplicationDPUSizes: t.procedure
    .input(type({ 'MaxResults?': 'string', 'NextToken?': 'string' }))
    .output(ListApplicationDPUSizesOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
