import { initTRPC, TRPCError } from '@trpc/server'
import {
  DisassociateResolverQueryLogConfigRequestSchema,
  DisassociateResolverQueryLogConfigResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetRoute53ResolverDisassociateResolverQueryLogConfigRouter = t.router({
  postXAmzTargetRoute53ResolverDisassociateResolverQueryLogConfig: t.procedure
    .input(DisassociateResolverQueryLogConfigRequestSchema)
    .output(DisassociateResolverQueryLogConfigResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
