import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { ListKeysResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetTrentServiceListKeysRouter = t.router({
  postXAmzTargetTrentServiceListKeys: t.procedure
    .input(type({ 'Limit?': 'string', 'Marker?': 'string' }))
    .output(ListKeysResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
