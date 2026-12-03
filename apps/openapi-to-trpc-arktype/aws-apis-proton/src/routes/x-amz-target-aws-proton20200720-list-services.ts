import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { ListServicesOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAwsProton20200720ListServicesRouter = t.router({
  postXAmzTargetAwsProton20200720ListServices: t.procedure
    .input(type({ 'maxResults?': 'string', 'nextToken?': 'string' }))
    .output(ListServicesOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
