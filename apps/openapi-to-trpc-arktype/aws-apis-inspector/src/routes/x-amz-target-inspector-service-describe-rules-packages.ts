import { initTRPC, TRPCError } from '@trpc/server'
import {
  DescribeRulesPackagesRequestSchema,
  DescribeRulesPackagesResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetInspectorServiceDescribeRulesPackagesRouter = t.router({
  postXAmzTargetInspectorServiceDescribeRulesPackages: t.procedure
    .input(DescribeRulesPackagesRequestSchema)
    .output(DescribeRulesPackagesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
