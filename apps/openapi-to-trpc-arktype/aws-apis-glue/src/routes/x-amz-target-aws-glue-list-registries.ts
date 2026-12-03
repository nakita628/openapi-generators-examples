import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { ListRegistriesResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSGlueListRegistriesRouter = t.router({
  postXAmzTargetAWSGlueListRegistries: t.procedure
    .input(type({ 'MaxResults?': 'string', 'NextToken?': 'string' }))
    .output(ListRegistriesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
