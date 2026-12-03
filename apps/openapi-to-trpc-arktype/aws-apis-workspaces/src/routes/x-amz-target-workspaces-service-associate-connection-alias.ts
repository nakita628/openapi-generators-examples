import { initTRPC, TRPCError } from '@trpc/server'
import {
  AssociateConnectionAliasRequestSchema,
  AssociateConnectionAliasResultSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetWorkspacesServiceAssociateConnectionAliasRouter = t.router({
  postXAmzTargetWorkspacesServiceAssociateConnectionAlias: t.procedure
    .input(AssociateConnectionAliasRequestSchema)
    .output(AssociateConnectionAliasResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
