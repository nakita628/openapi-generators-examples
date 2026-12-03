import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  BoxScoreSchema,
  BoxScoreV3Schema,
  ByeSchema,
  DailyFantasyPlayerSchema,
  DailyFantasyScoringSchema,
  DfsSlateSchema,
  FantasyDefenseGameSchema,
  FantasyDefenseSeasonSchema,
  FantasyPlayerSchema,
  GameSchema,
  InjurySchema,
  NewsSchema,
  PlayerDetailSchema,
  PlayerGameRedZoneSchema,
  PlayerGameSchema,
  PlayerInfoSchema,
  PlayerOwnershipSchema,
  PlayerSchema,
  PlayerSeasonRedZoneSchema,
  PlayerSeasonSchema,
  PlayerSeasonThirdDownSchema,
  ScheduleSchema,
  ScoreSchema,
  StadiumSchema,
  StandingSchema,
  TeamGameSchema,
  TeamSchema,
  TeamSeasonSchema,
  TimeframeSchema,
} from '../components'

const t = initTRPC.create()

export const rootRouter = t.router({
  getFormatActiveBoxScores: t.procedure
    .input(type({ format: "'XML' | 'JSON'" }))
    .output(type(BoxScoreSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFormatAllTeams: t.procedure
    .input(type({ format: 'string' }))
    .output(type(TeamSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFormatAreAnyGamesInProgress: t.procedure
    .input(type({ format: "'XML' | 'JSON'" }))
    .output(type('boolean'))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFormatBoxScoreSeasonWeekHometeam: t.procedure
    .input(type({ format: "'XML' | 'JSON'", season: 'string', week: 'string', hometeam: 'string' }))
    .output(BoxScoreSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFormatBoxScoreByScoreIDV3Scoreid: t.procedure
    .input(type({ format: "'XML' | 'JSON'", scoreid: 'string' }))
    .output(BoxScoreV3Schema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFormatBoxScoreV3SeasonWeekHometeam: t.procedure
    .input(type({ format: "'XML' | 'JSON'", season: 'string', week: 'string', hometeam: 'string' }))
    .output(BoxScoreV3Schema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFormatBoxScoresSeasonWeek: t.procedure
    .input(type({ format: "'XML' | 'JSON'", season: 'string', week: 'string' }))
    .output(type(BoxScoreSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFormatBoxScoresDeltaSeasonWeekMinutes: t.procedure
    .input(type({ format: "'XML' | 'JSON'", season: 'string', week: 'string', minutes: 'string' }))
    .output(type(BoxScoreSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFormatBoxScoresDeltaV3SeasonWeekPlayerstoincludeMinutes: t.procedure
    .input(
      type({
        format: "'XML' | 'JSON'",
        season: 'string',
        week: 'string',
        playerstoinclude: "'all' | 'fantasy' | 'idp'",
        minutes: 'string',
      }),
    )
    .output(type(BoxScoreV3Schema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFormatByesSeason: t.procedure
    .input(type({ format: 'string', season: 'string' }))
    .output(type(ByeSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFormatCurrentSeason: t.procedure
    .input(type({ format: 'string' }))
    .output(type('number.integer | null'))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFormatCurrentWeek: t.procedure
    .input(type({ format: 'string' }))
    .output(type('number.integer | null'))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFormatDailyFantasyPlayersDate: t.procedure
    .input(type({ format: "'XML' | 'JSON'", date: 'string' }))
    .output(type(DailyFantasyPlayerSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFormatDailyFantasyPointsDate: t.procedure
    .input(type({ format: "'XML' | 'JSON'", date: 'string' }))
    .output(type(DailyFantasyScoringSchema).array())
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
  getFormatFantasyDefenseByGameSeasonWeek: t.procedure
    .input(type({ format: "'XML' | 'JSON'", season: 'string', week: 'string' }))
    .output(type(FantasyDefenseGameSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFormatFantasyDefenseByGameByTeamSeasonWeekTeam: t.procedure
    .input(type({ format: "'XML' | 'JSON'", season: 'string', week: 'string', team: 'string' }))
    .output(FantasyDefenseGameSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFormatFantasyDefenseBySeasonSeason: t.procedure
    .input(type({ format: "'XML' | 'JSON'", season: 'string' }))
    .output(type(FantasyDefenseSeasonSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFormatFantasyDefenseBySeasonByTeamSeasonTeam: t.procedure
    .input(type({ format: "'XML' | 'JSON'", season: 'string', team: 'string' }))
    .output(FantasyDefenseSeasonSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFormatFantasyPlayers: t.procedure
    .input(type({ format: "'XML' | 'JSON'" }))
    .output(type(FantasyPlayerSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFormatFantasyPlayersIDP: t.procedure
    .input(type({ format: "'XML' | 'JSON'" }))
    .output(type(FantasyPlayerSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFormatFinalBoxScores: t.procedure
    .input(type({ format: "'XML' | 'JSON'" }))
    .output(type(BoxScoreSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFormatFreeAgents: t.procedure
    .input(type({ format: "'XML' | 'JSON'" }))
    .output(type(PlayerSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFormatGameLeagueLeadersSeasonWeekPositionColumn: t.procedure
    .input(
      type({
        format: "'XML' | 'JSON'",
        season: 'string',
        week: 'string',
        position:
          "'ALL' | 'OFFENSE' | 'QB' | 'RB' | 'WR' | 'TE' | 'DEFENSE' | 'DL' | 'LB' | 'DB' | 'K'",
        column:
          "'FantasyPoints' | 'PassingYards' | 'RushingYards' | 'Receptions' | 'Sacks' | 'Interceptions' | 'Touchdowns'",
      }),
    )
    .output(type(PlayerGameSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFormatGameStatsSeason: t.procedure
    .input(type({ format: "'XML' | 'JSON'", season: 'string' }))
    .output(type(GameSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFormatGameStatsByWeekSeasonWeek: t.procedure
    .input(type({ format: "'XML' | 'JSON'", season: 'string', week: 'string' }))
    .output(type(GameSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFormatInjuriesSeasonWeek: t.procedure
    .input(type({ format: "'XML' | 'JSON'", season: 'string', week: 'string' }))
    .output(type(InjurySchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFormatInjuriesSeasonWeekTeam: t.procedure
    .input(type({ format: "'XML' | 'JSON'", season: 'string', week: 'string', team: 'string' }))
    .output(type(InjurySchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFormatLastCompletedSeason: t.procedure
    .input(type({ format: 'string' }))
    .output(type('number.integer | null'))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFormatLastCompletedWeek: t.procedure
    .input(type({ format: 'string' }))
    .output(type('number.integer | null'))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFormatLiveBoxScores: t.procedure
    .input(type({ format: "'XML' | 'JSON'" }))
    .output(type(BoxScoreSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFormatNews: t.procedure
    .input(type({ format: 'string' }))
    .output(type(NewsSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFormatNewsByDateDate: t.procedure
    .input(type({ format: 'string', date: 'string' }))
    .output(type(NewsSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFormatNewsByPlayerIDPlayerid: t.procedure
    .input(type({ format: 'string', playerid: 'string' }))
    .output(type(NewsSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFormatNewsByTeamTeam: t.procedure
    .input(type({ format: 'string', team: 'string' }))
    .output(type(NewsSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFormatPlayerPlayerid: t.procedure
    .input(type({ format: "'XML' | 'JSON'", playerid: 'string' }))
    .output(PlayerDetailSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFormatPlayerGameRedZoneInsideFiveStatsSeasonWeek: t.procedure
    .input(type({ format: "'XML' | 'JSON'", season: 'string', week: 'string' }))
    .output(type(PlayerGameRedZoneSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFormatPlayerGameRedZoneInsideTenStatsSeasonWeek: t.procedure
    .input(type({ format: "'XML' | 'JSON'", season: 'string', week: 'string' }))
    .output(type(PlayerGameRedZoneSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFormatPlayerGameRedZoneStatsSeasonWeek: t.procedure
    .input(type({ format: "'XML' | 'JSON'", season: 'string', week: 'string' }))
    .output(type(PlayerGameRedZoneSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFormatPlayerGameStatsByPlayerIDSeasonWeekPlayerid: t.procedure
    .input(type({ format: "'XML' | 'JSON'", season: 'string', week: 'string', playerid: 'string' }))
    .output(PlayerGameSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFormatPlayerGameStatsBySeasonSeasonPlayeridNumberofgames: t.procedure
    .input(
      type({
        format: "'JSON' | 'XML'",
        season: 'string',
        playerid: 'string',
        numberofgames: 'string',
      }),
    )
    .output(type(PlayerGameSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFormatPlayerGameStatsByTeamSeasonWeekTeam: t.procedure
    .input(type({ format: "'XML' | 'JSON'", season: 'string', week: 'string', team: 'string' }))
    .output(type(PlayerGameSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFormatPlayerGameStatsByWeekSeasonWeek: t.procedure
    .input(type({ format: "'XML' | 'JSON'", season: 'string', week: 'string' }))
    .output(type(PlayerGameSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFormatPlayerGameStatsByWeekDeltaSeasonWeekMinutes: t.procedure
    .input(type({ format: "'XML' | 'JSON'", season: 'string', week: 'string', minutes: 'string' }))
    .output(type(PlayerGameSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFormatPlayerGameStatsDeltaMinutes: t.procedure
    .input(type({ format: "'XML' | 'JSON'", minutes: 'string' }))
    .output(type(PlayerGameSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFormatPlayerOwnershipSeasonWeek: t.procedure
    .input(type({ format: "'XML' | 'JSON'", season: 'string', week: 'string' }))
    .output(type(PlayerOwnershipSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFormatPlayerSeasonRedZoneInsideFiveStatsSeason: t.procedure
    .input(type({ format: "'XML' | 'JSON'", season: 'string' }))
    .output(type(PlayerSeasonRedZoneSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFormatPlayerSeasonRedZoneInsideTenStatsSeason: t.procedure
    .input(type({ format: "'XML' | 'JSON'", season: 'string' }))
    .output(type(PlayerSeasonRedZoneSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFormatPlayerSeasonRedZoneStatsSeason: t.procedure
    .input(type({ format: "'XML' | 'JSON'", season: 'string' }))
    .output(type(PlayerSeasonRedZoneSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFormatPlayerSeasonStatsSeason: t.procedure
    .input(type({ format: "'XML' | 'JSON'", season: 'string' }))
    .output(type(PlayerSeasonSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFormatPlayerSeasonStatsByPlayerIDSeasonPlayerid: t.procedure
    .input(type({ format: "'XML' | 'JSON'", season: 'string', playerid: 'string' }))
    .output(type(PlayerSeasonSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFormatPlayerSeasonStatsByTeamSeasonTeam: t.procedure
    .input(type({ format: "'XML' | 'JSON'", season: 'string', team: 'string' }))
    .output(type(PlayerSeasonSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFormatPlayerSeasonThirdDownStatsSeason: t.procedure
    .input(type({ format: "'XML' | 'JSON'", season: 'string' }))
    .output(type(PlayerSeasonThirdDownSchema).array())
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
    .output(type(PlayerDetailSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFormatProBowlersSeason: t.procedure
    .input(type({ format: "'XML' | 'JSON'", season: 'string' }))
    .output(type(PlayerInfoSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFormatRecentlyUpdatedBoxScoresMinutes: t.procedure
    .input(type({ format: "'XML' | 'JSON'", minutes: 'string' }))
    .output(type(BoxScoreSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFormatRookiesSeason: t.procedure
    .input(type({ format: 'string', season: 'string' }))
    .output(type(PlayerSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFormatSchedulesSeason: t.procedure
    .input(type({ format: 'string', season: 'string' }))
    .output(type(ScheduleSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFormatScoresSeason: t.procedure
    .input(type({ format: 'string', season: 'string' }))
    .output(type(ScoreSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFormatScoresByDateDate: t.procedure
    .input(type({ format: 'string', date: 'string' }))
    .output(type(ScoreSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFormatScoresByWeekSeasonWeek: t.procedure
    .input(type({ format: 'string', season: 'string', week: 'string' }))
    .output(type(ScoreSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFormatSeasonLeagueLeadersSeasonPositionColumn: t.procedure
    .input(
      type({
        format: "'XML' | 'JSON'",
        season: 'string',
        position:
          "'ALL' | 'OFFENSE' | 'QB' | 'RB' | 'WR' | 'TE' | 'DEFENSE' | 'DL' | 'LB' | 'DB' | 'K'",
        column:
          "'FantasyPoints' | 'PassingYards' | 'RushingYards' | 'Receptions' | 'Sacks' | 'Interceptions' | 'Touchdowns'",
      }),
    )
    .output(type(PlayerSeasonSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFormatSimulatedBoxScoresV3Numberofplays: t.procedure
    .input(type({ format: "'XML' | 'JSON'", numberofplays: 'string' }))
    .output(type(BoxScoreV3Schema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFormatSimulatedScoresNumberofplays: t.procedure
    .input(type({ format: "'XML' | 'JSON'", numberofplays: 'string' }))
    .output(type(ScoreSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFormatStadiums: t.procedure
    .input(type({ format: 'string' }))
    .output(type(StadiumSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFormatStandingsSeason: t.procedure
    .input(type({ format: 'string', season: 'string' }))
    .output(type(StandingSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFormatTeamGameStatsSeasonWeek: t.procedure
    .input(type({ format: "'XML' | 'JSON'", season: 'string', week: 'string' }))
    .output(type(TeamGameSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFormatTeamGameStatsBySeasonSeasonTeamidNumberofgames: t.procedure
    .input(
      type({
        format: "'JSON' | 'XML'",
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
  getFormatTeams: t.procedure
    .input(type({ format: 'string' }))
    .output(type(TeamSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFormatTeamsSeason: t.procedure
    .input(type({ format: 'string', season: 'string' }))
    .output(type(TeamSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFormatTimeframesType: t.procedure
    .input(type({ format: 'string', type: 'string' }))
    .output(type(TimeframeSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFormatUpcomingSeason: t.procedure
    .input(type({ format: 'string' }))
    .output(type('number.integer | null'))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFormatUpcomingWeek: t.procedure
    .input(type({ format: 'string' }))
    .output(type('number.integer | null'))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
