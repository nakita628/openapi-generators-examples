import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { PlayByPlaySchema } from '../components'

const t = initTRPC.create()

export const rootRouter = t.router({
  getFormatPlayByPlaySeasonWeekHometeam: t.procedure
    .input(type({ format: "'XML' | 'JSON'", season: 'string', week: 'string', hometeam: 'string' }))
    .output(PlayByPlaySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFormatPlayByPlayDeltaSeasonWeekMinutes: t.procedure
    .input(type({ format: "'XML' | 'JSON'", season: 'string', week: 'string', minutes: 'string' }))
    .output(type(PlayByPlaySchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFormatSimulatedPlayByPlayNumberofplays: t.procedure
    .input(type({ format: "'XML' | 'JSON'", numberofplays: 'string' }))
    .output(type(PlayByPlaySchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
