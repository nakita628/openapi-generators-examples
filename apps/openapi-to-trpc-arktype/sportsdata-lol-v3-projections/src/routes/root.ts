import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { DfsSlateSchema, PlayerGameProjectionSchema } from '../components'

const t = initTRPC.create()

export const rootRouter = t.router({
  getFormatDfsSlatesByDateDate: t.procedure
    .input(type({ format: "'json' | 'xml'", date: 'string' }))
    .output(type(DfsSlateSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFormatPlayerGameProjectionStatsByDateDate: t.procedure
    .input(type({ format: "'xml' | 'json'", date: 'string' }))
    .output(type(PlayerGameProjectionSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFormatPlayerGameProjectionStatsByPlayerDatePlayerid: t.procedure
    .input(type({ format: "'xml' | 'json'", date: 'string', playerid: 'string' }))
    .output(type(PlayerGameProjectionSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
