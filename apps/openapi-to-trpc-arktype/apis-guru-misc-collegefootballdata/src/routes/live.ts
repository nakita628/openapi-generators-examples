import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { LivePlayByPlaySchema } from '../components'

const t = initTRPC.create()

export const liveRouter = t.router({
  getLivePlays: t.procedure
    .input(type({ id: 'number.integer' }))
    .output(LivePlayByPlaySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
