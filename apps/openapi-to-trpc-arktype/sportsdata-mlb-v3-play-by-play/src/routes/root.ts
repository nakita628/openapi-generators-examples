import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { PlayByPlaySchema } from '../components'

const t = initTRPC.create()

export const rootRouter = t.router({
  getFormatPlayByPlayGameid: t.procedure
    .input(type({ format: "'XML' | 'JSON'", gameid: 'string' }))
    .output(PlayByPlaySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFormatPlayByPlayDeltaDateMinutes: t.procedure
    .input(type({ format: "'XML' | 'JSON'", date: 'string', minutes: 'string' }))
    .output(type(PlayByPlaySchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
