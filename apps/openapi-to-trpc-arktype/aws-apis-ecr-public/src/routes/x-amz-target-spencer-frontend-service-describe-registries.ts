import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { DescribeRegistriesResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetSpencerFrontendServiceDescribeRegistriesRouter = t.router({
  postXAmzTargetSpencerFrontendServiceDescribeRegistries: t.procedure
    .input(type({ 'maxResults?': 'string', 'nextToken?': 'string' }))
    .output(DescribeRegistriesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
