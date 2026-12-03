import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { ApiResponseSchema } from '../components'

const t = initTRPC.create()

export const stopRouter = t.router({
  getStopScanId: t.procedure
    .input(type({ scanId: 'number.integer' }))
    .output(ApiResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
