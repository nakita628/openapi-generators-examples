import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { SuccessStatusSchema } from '../components'

const t = initTRPC.create()

export const configRouter = t.router({
  postConfig: t.procedure
    .input(type({ 'log-slow-requests-time-ms': 'number.integer' }))
    .output(SuccessStatusSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
