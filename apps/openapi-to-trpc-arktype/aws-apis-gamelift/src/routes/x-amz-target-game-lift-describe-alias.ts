import { initTRPC, TRPCError } from '@trpc/server'
import { DescribeAliasInputSchema, DescribeAliasOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetGameLiftDescribeAliasRouter = t.router({
  postXAmzTargetGameLiftDescribeAlias: t.procedure
    .input(DescribeAliasInputSchema)
    .output(DescribeAliasOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
