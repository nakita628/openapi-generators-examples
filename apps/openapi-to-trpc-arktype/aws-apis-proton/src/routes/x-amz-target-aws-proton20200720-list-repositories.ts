import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { ListRepositoriesOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAwsProton20200720ListRepositoriesRouter = t.router({
  postXAmzTargetAwsProton20200720ListRepositories: t.procedure
    .input(type({ 'maxResults?': 'string', 'nextToken?': 'string' }))
    .output(ListRepositoriesOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
