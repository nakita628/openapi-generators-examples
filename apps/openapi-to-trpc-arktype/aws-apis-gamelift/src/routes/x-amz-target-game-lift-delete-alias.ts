import { initTRPC, TRPCError } from '@trpc/server'
import { DeleteAliasInputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetGameLiftDeleteAliasRouter = t.router({
  postXAmzTargetGameLiftDeleteAlias: t.procedure.input(DeleteAliasInputSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
