import { initTRPC, TRPCError } from '@trpc/server'
import { UpdateAliasRequestSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetTrentServiceUpdateAliasRouter = t.router({
  postXAmzTargetTrentServiceUpdateAlias: t.procedure
    .input(UpdateAliasRequestSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
