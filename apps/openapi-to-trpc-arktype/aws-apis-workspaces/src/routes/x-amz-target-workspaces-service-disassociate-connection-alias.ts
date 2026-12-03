import { initTRPC, TRPCError } from '@trpc/server'
import {
  DisassociateConnectionAliasRequestSchema,
  DisassociateConnectionAliasResultSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetWorkspacesServiceDisassociateConnectionAliasRouter = t.router({
  postXAmzTargetWorkspacesServiceDisassociateConnectionAlias: t.procedure
    .input(DisassociateConnectionAliasRequestSchema)
    .output(DisassociateConnectionAliasResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
