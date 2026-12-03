import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { OperationStatusSchema } from '../components'

const t = initTRPC.create()

export const cacheRouter = t.router({
  deleteCacheKey: t.procedure
    .input(type({ key: 'string' }))
    .output(OperationStatusSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
