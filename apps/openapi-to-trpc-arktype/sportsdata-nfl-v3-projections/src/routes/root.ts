import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  DfsSlateSchema,
  DfsSlateWithOwnershipProjectionSchema,
  FantasyDefenseGameProjectionSchema,
  FantasyDefenseSeasonProjectionSchema,
  PlayerGameProjectionSchema,
  PlayerSchema,
  PlayerSeasonProjectionSchema,
} from '../components'

const t = initTRPC.create()

export const rootRouter = t.router({
  getFormatDfsSlateOwnershipProjectionsBySlateIDSlateId: t.procedure
    .input(type({ format: "'XML' | 'JSON'", slateId: 'string' }))
    .output(DfsSlateWithOwnershipProjectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFormatDfsSlatesByDateDate: t.procedure
    .input(type({ format: "'XML' | 'JSON'", date: 'string' }))
    .output(type(DfsSlateSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFormatDfsSlatesByWeekSeasonWeek: t.procedure
    .input(type({ format: "'XML' | 'JSON'", season: 'string', week: 'string' }))
    .output(type(DfsSlateSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFormatFantasyDefenseProjectionsByGameSeasonWeek: t.procedure
    .input(type({ format: "'XML' | 'JSON'", season: 'string', week: 'string' }))
    .output(type(FantasyDefenseGameProjectionSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFormatFantasyDefenseProjectionsBySeasonSeason: t.procedure
    .input(type({ format: "'XML' | 'JSON'", season: 'string' }))
    .output(type(FantasyDefenseSeasonProjectionSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFormatIdpPlayerGameProjectionStatsByPlayerIDSeasonWeekPlayerid: t.procedure
    .input(type({ format: "'XML' | 'JSON'", season: 'string', week: 'string', playerid: 'string' }))
    .output(PlayerGameProjectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFormatIdpPlayerGameProjectionStatsByTeamSeasonWeekTeam: t.procedure
    .input(type({ format: "'XML' | 'JSON'", season: 'string', week: 'string', team: 'string' }))
    .output(type(PlayerGameProjectionSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFormatIdpPlayerGameProjectionStatsByWeekSeasonWeek: t.procedure
    .input(type({ format: "'XML' | 'JSON'", season: 'string', week: 'string' }))
    .output(type(PlayerGameProjectionSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFormatInjuredPlayers: t.procedure
    .input(type({ format: "'XML' | 'JSON'" }))
    .output(type(PlayerSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFormatPlayerGameProjectionStatsByPlayerIDSeasonWeekPlayerid: t.procedure
    .input(type({ format: "'XML' | 'JSON'", season: 'string', week: 'string', playerid: 'string' }))
    .output(PlayerGameProjectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFormatPlayerGameProjectionStatsByTeamSeasonWeekTeam: t.procedure
    .input(type({ format: "'XML' | 'JSON'", season: 'string', week: 'string', team: 'string' }))
    .output(type(PlayerGameProjectionSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFormatPlayerGameProjectionStatsByWeekSeasonWeek: t.procedure
    .input(type({ format: "'XML' | 'JSON'", season: 'string', week: 'string' }))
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
  getFormatPlayerSeasonProjectionStatsByPlayerIDSeasonPlayerid: t.procedure
    .input(type({ format: "'XML' | 'JSON'", season: 'string', playerid: 'string' }))
    .output(PlayerSeasonProjectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFormatPlayerSeasonProjectionStatsByTeamSeasonTeam: t.procedure
    .input(type({ format: "'XML' | 'JSON'", season: 'string', team: 'string' }))
    .output(type(PlayerSeasonProjectionSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFormatUpcomingDfsSlateOwnershipProjections: t.procedure
    .input(type({ format: "'XML' | 'JSON'" }))
    .output(type(DfsSlateWithOwnershipProjectionSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
