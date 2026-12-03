import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { BetSlipResponseSchema, LegSchema } from '../components'

const t = initTRPC.create()

export const betslipsRouter = t.router({
  postBetslips: t.procedure
    .input(type({ 'expanded?': 'string', 'legs?': type(LegSchema).array() }))
    .output(BetSlipResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
