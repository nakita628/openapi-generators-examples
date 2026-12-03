import { initTRPC, TRPCError } from '@trpc/server'
import {
  GetResolverRuleAssociationRequestSchema,
  GetResolverRuleAssociationResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetRoute53ResolverGetResolverRuleAssociationRouter = t.router({
  postXAmzTargetRoute53ResolverGetResolverRuleAssociation: t.procedure
    .input(GetResolverRuleAssociationRequestSchema)
    .output(GetResolverRuleAssociationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
