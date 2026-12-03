import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { NewsSchema } from '../components'

const t = initTRPC.create()

export const rootRouter = t.router({
  getFormatRotoBallerPremiumNews: t.procedure
    .input(type({ format: "'xml' | 'json'" }))
    .output(type(NewsSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFormatRotoBallerPremiumNewsByDateDate: t.procedure
    .input(type({ format: "'xml' | 'json'", date: 'string' }))
    .output(type(NewsSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFormatRotoBallerPremiumNewsByPlayerIDPlayerid: t.procedure
    .input(type({ format: "'xml' | 'json'", playerid: 'string' }))
    .output(type(NewsSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFormatRotoBallerPremiumNewsByTeamTeam: t.procedure
    .input(type({ format: "'xml' | 'json'", team: 'string' }))
    .output(type(NewsSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
