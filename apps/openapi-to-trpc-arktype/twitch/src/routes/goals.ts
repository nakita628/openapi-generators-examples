import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { GetCreatorGoalsResponseSchema } from '../components'

const t = initTRPC.create()

export const goalsRouter = t.router({
  getGoals: t.procedure
    .input(type({ broadcaster_id: 'string' }))
    .output(GetCreatorGoalsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
