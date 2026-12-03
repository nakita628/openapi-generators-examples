import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  DfsSlateSchema,
  InjurySchema,
  LeaderboardSchema,
  NewsSchema,
  PlayerSchema,
  PlayerSeasonSchema,
  PlayerTournamentProjectionSchema,
  PlayerTournamentSchema,
  SeasonSchema,
  TournamentSchema,
} from '../components'

const t = initTRPC.create()

export const rootRouter = t.router({
  getFormatCurrentSeason: t.procedure
    .input(type({ format: "'XML' | 'JSON'" }))
    .output(SeasonSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFormatDfsSlatesByTournamentTournamentid: t.procedure
    .input(type({ format: "'XML' | 'JSON'", tournamentid: 'string' }))
    .output(type(DfsSlateSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFormatInjuries: t.procedure
    .input(type({ format: "'XML' | 'JSON'" }))
    .output(type(InjurySchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFormatInjuriesByHistorical: t.procedure
    .input(type({ format: "'XML' | 'JSON'" }))
    .output(type(InjurySchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFormatLeaderboardTournamentid: t.procedure
    .input(type({ format: "'XML' | 'JSON'", tournamentid: 'string' }))
    .output(LeaderboardSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFormatNews: t.procedure
    .input(type({ format: "'XML' | 'JSON'" }))
    .output(type(NewsSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFormatNewsByDateDate: t.procedure
    .input(type({ format: "'XML' | 'JSON'", date: 'string' }))
    .output(type(NewsSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFormatNewsByPlayerIDPlayerid: t.procedure
    .input(type({ format: "'XML' | 'JSON'", playerid: 'string' }))
    .output(type(NewsSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFormatPlayerPlayerid: t.procedure
    .input(type({ format: "'XML' | 'JSON'", playerid: 'string' }))
    .output(PlayerSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFormatPlayerSeasonStatsSeason: t.procedure
    .input(type({ format: "'XML' | 'JSON'", season: 'string' }))
    .output(type(PlayerSeasonSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFormatPlayerTournamentProjectionStatsTournamentid: t.procedure
    .input(type({ format: "'XML' | 'JSON'", tournamentid: 'string' }))
    .output(type(PlayerTournamentProjectionSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFormatPlayerTournamentStatsByPlayerTournamentidPlayerid: t.procedure
    .input(type({ format: "'XML' | 'JSON'", tournamentid: 'string', playerid: 'string' }))
    .output(PlayerTournamentSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFormatPlayers: t.procedure
    .input(type({ format: "'XML' | 'JSON'" }))
    .output(type(PlayerSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFormatTournaments: t.procedure
    .input(type({ format: "'XML' | 'JSON'" }))
    .output(type(TournamentSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFormatTournamentsSeason: t.procedure
    .input(type({ format: "'XML' | 'JSON'", season: 'string' }))
    .output(type(TournamentSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
