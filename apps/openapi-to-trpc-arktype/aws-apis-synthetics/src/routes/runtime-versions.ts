import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { DescribeRuntimeVersionsResponseSchema } from '../components'

const t = initTRPC.create()

export const runtimeVersionsRouter = t.router({
  postRuntimeVersions: t.procedure
    .input(type({ 'MaxResults?': 'string', 'NextToken?': 'string' }))
    .output(DescribeRuntimeVersionsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
