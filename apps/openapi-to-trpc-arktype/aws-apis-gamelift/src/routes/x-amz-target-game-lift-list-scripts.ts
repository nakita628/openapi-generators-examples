import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { ListScriptsOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetGameLiftListScriptsRouter = t.router({
  postXAmzTargetGameLiftListScripts: t.procedure
    .input(type({ 'Limit?': 'string', 'NextToken?': 'string' }))
    .output(ListScriptsOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
