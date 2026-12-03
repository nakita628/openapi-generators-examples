import { initTRPC, TRPCError } from '@trpc/server'
import { CreateAliasRequestSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetTrentServiceCreateAliasRouter = t.router({
  postXAmzTargetTrentServiceCreateAlias: t.procedure
    .input(CreateAliasRequestSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
