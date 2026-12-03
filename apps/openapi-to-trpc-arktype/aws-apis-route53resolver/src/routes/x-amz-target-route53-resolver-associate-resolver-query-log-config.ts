import { initTRPC, TRPCError } from '@trpc/server'
import {
  AssociateResolverQueryLogConfigRequestSchema,
  AssociateResolverQueryLogConfigResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetRoute53ResolverAssociateResolverQueryLogConfigRouter = t.router({
  postXAmzTargetRoute53ResolverAssociateResolverQueryLogConfig: t.procedure
    .input(AssociateResolverQueryLogConfigRequestSchema)
    .output(AssociateResolverQueryLogConfigResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
