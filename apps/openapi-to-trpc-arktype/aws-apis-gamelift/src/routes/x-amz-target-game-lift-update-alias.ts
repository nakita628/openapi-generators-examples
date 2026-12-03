import { initTRPC, TRPCError } from '@trpc/server'
import { UpdateAliasInputSchema, UpdateAliasOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetGameLiftUpdateAliasRouter = t.router({
  postXAmzTargetGameLiftUpdateAlias: t.procedure
    .input(UpdateAliasInputSchema)
    .output(UpdateAliasOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
