import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { PlayerSchema } from '../components'

const t = initTRPC.create()

export const rosterRouter = t.router({
  getRoster: t.procedure
    .input(type({ 'team?': 'string', 'year?': 'number.integer >= 2009' }))
    .output(type(PlayerSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
