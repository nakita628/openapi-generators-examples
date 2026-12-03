import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { TeamTalentSchema } from '../components'

const t = initTRPC.create()

export const talentRouter = t.router({
  getTalent: t.procedure
    .input(type({ 'year?': 'number.integer >= 2015' }))
    .output(type(TeamTalentSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
