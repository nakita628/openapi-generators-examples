import { initTRPC, TRPCError } from '@trpc/server'
import {
  DescribeInboundDmarcSettingsRequestSchema,
  DescribeInboundDmarcSettingsResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetWorkMailServiceDescribeInboundDmarcSettingsRouter = t.router({
  postXAmzTargetWorkMailServiceDescribeInboundDmarcSettings: t.procedure
    .input(DescribeInboundDmarcSettingsRequestSchema)
    .output(DescribeInboundDmarcSettingsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
