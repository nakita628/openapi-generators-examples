import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const hackathonsRouter = t.router({
  getHackathonsComingJson: t.procedure
    .input(type({ 'page?': 'number.integer >= -2147483648 & number.integer <= 2147483647' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getHackathonsIdJson: t.procedure
    .input(type({ id: 'number.integer >= -2147483648 & number.integer <= 2147483647' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
