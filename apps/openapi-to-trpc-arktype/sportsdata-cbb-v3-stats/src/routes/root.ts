import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  BoxScoreSchema,
  ConferenceSchema,
  GameSchema,
  PlayerGameProjectionSchema,
  PlayerGameSchema,
  PlayerSchema,
  PlayerSeasonSchema,
  SeasonSchema,
  StadiumSchema,
  TeamGameSchema,
  TeamSchema,
  TeamSeasonSchema,
  TournamentSchema,
} from '../components'

const t = initTRPC.create()

export const rootRouter = t.router({
  getFormatAreAnyGamesInProgress: t.procedure
    .input(type({ format: "'XML' | 'JSON'" }))
    .output(type('boolean'))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFormatBoxScoreGameid: t.procedure
    .input(type({ format: "'XML' | 'JSON'", gameid: 'string' }))
    .output(BoxScoreSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFormatBoxScoresDate: t.procedure
    .input(type({ format: "'XML' | 'JSON'", date: 'string' }))
    .output(type(BoxScoreSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFormatBoxScoresDeltaDateMinutes: t.procedure
    .input(type({ format: "'XML' | 'JSON'", date: 'string', minutes: 'string' }))
    .output(type(BoxScoreSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFormatCurrentSeason: t.procedure
    .input(type({ format: "'XML' | 'JSON'" }))
    .output(SeasonSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFormatGamesSeason: t.procedure
    .input(type({ format: "'XML' | 'JSON'", season: 'string' }))
    .output(type(GameSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFormatGamesByDateDate: t.procedure
    .input(type({ format: "'XML' | 'JSON'", date: 'string' }))
    .output(type(GameSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFormatInjuredPlayers: t.procedure
    .input(type({ format: "'XML' | 'JSON'" }))
    .output(type(PlayerSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFormatLeagueHierarchy: t.procedure
    .input(type({ format: "'XML' | 'JSON'" }))
    .output(type(ConferenceSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFormatPlayerPlayerid: t.procedure
    .input(type({ format: "'XML' | 'JSON'", playerid: 'string' }))
    .output(PlayerSchema)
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
    .output(PlayerGameProjectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFormatPlayerGameStatsByDateDate: t.procedure
    .input(type({ format: "'XML' | 'JSON'", date: 'string' }))
    .output(type(PlayerGameSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFormatPlayerGameStatsByPlayerDatePlayerid: t.procedure
    .input(type({ format: "'XML' | 'JSON'", date: 'string', playerid: 'string' }))
    .output(PlayerGameSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFormatPlayerGameStatsBySeasonSeasonPlayeridNumberofgames: t.procedure
    .input(
      type({
        format: "'XML' | 'JSON'",
        season: 'string',
        playerid: 'string',
        numberofgames: 'string',
      }),
    )
    .output(type(PlayerGameSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFormatPlayerSeasonStatsSeason: t.procedure
    .input(type({ format: "'XML' | 'JSON'", season: 'string' }))
    .output(type(PlayerSeasonSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFormatPlayerSeasonStatsByPlayerSeasonPlayerid: t.procedure
    .input(type({ format: "'XML' | 'JSON'", season: 'string', playerid: 'string' }))
    .output(PlayerSeasonSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFormatPlayerSeasonStatsByTeamSeasonTeam: t.procedure
    .input(type({ format: "'XML' | 'JSON'", season: 'string', team: 'string' }))
    .output(type(PlayerSeasonSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFormatPlayers: t.procedure
    .input(type({ format: "'XML' | 'JSON'" }))
    .output(type(PlayerSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFormatPlayersTeam: t.procedure
    .input(type({ format: "'XML' | 'JSON'", team: 'string' }))
    .output(type(PlayerSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFormatStadiums: t.procedure
    .input(type({ format: "'XML' | 'JSON'" }))
    .output(type(StadiumSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFormatTeamGameStatsByDateDate: t.procedure
    .input(type({ format: "'XML' | 'JSON'", date: 'string' }))
    .output(type(TeamGameSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFormatTeamGameStatsBySeasonSeasonTeamidNumberofgames: t.procedure
    .input(
      type({
        format: "'XML' | 'JSON'",
        season: 'string',
        teamid: 'string',
        numberofgames: 'string',
      }),
    )
    .output(type(TeamGameSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFormatTeamSeasonStatsSeason: t.procedure
    .input(type({ format: "'XML' | 'JSON'", season: 'string' }))
    .output(type(TeamSeasonSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFormatTournamentSeason: t.procedure
    .input(type({ format: "'XML' | 'JSON'", season: 'string' }))
    .output(TournamentSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFormatTeams: t.procedure
    .input(type({ format: "'XML' | 'JSON'" }))
    .output(type(TeamSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
