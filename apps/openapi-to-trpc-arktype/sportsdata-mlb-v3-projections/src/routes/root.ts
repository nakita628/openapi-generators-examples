import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  DfsSlateSchema,
  PlayerGameProjectionSchema,
  PlayerSchema,
  PlayerSeasonProjectionSchema,
  StartingLineupsSchema,
  TeamDepthChartSchema,
} from '../components'

const t = initTRPC.create()

export const rootRouter = t.router({
  getFormatDepthCharts: t.procedure
    .input(type({ format: "'XML' | 'JSON'" }))
    .output(type(TeamDepthChartSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFormatDfsSlatesByDateDate: t.procedure
    .input(type({ format: "'XML' | 'JSON'", date: 'string' }))
    .output(type(DfsSlateSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFormatInjuredPlayers: t.procedure
    .input(type({ format: "'XML' | 'JSON'" }))
    .output(type(PlayerSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFormatPlayerGameProjectionStatsByDateDate: t.procedure
    .input(type({ format: "'XML' | 'JSON'", date: 'string' }))
    .output(type(PlayerGameProjectionSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFormatPlayerGameProjectionStatsByPlayerDatePlayerid: t.procedure
    .input(type({ format: "'XML' | 'JSON'", date: 'string', playerid: 'string' }))
    .output(type(PlayerGameProjectionSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFormatPlayerSeasonProjectionStatsSeason: t.procedure
    .input(type({ format: "'XML' | 'JSON'", season: 'string' }))
    .output(type(PlayerSeasonProjectionSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFormatStartingLineupsByDateDate: t.procedure
    .input(type({ format: "'XML' | 'JSON'", date: 'string' }))
    .output(type(StartingLineupsSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
