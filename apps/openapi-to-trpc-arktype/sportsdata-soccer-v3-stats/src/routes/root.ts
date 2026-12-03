import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  AreaSchema,
  BoxScoreSchema,
  CompetitionDetailSchema,
  CompetitionSchema,
  DfsSlateSchema,
  GameSchema,
  MembershipSchema,
  PlayerGameSchema,
  PlayerSchema,
  PlayerSeasonSchema,
  SeasonTeamSchema,
  StandingSchema,
  TeamGameSchema,
  TeamSchema,
  TeamSeasonSchema,
  VenueSchema,
} from '../components'

const t = initTRPC.create()

export const rootRouter = t.router({
  getFormatActiveMemberships: t.procedure
    .input(type({ format: "'xml' | 'json'" }))
    .output(type(MembershipSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFormatAreas: t.procedure
    .input(type({ format: "'xml' | 'json'" }))
    .output(type(AreaSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFormatBoxScoreGameid: t.procedure
    .input(type({ format: "'xml' | 'json'", gameid: 'string' }))
    .output(BoxScoreSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFormatBoxScoresDate: t.procedure
    .input(type({ format: "'xml' | 'json'", date: 'string' }))
    .output(type(BoxScoreSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFormatBoxScoresByCompetitionCompetitionDate: t.procedure
    .input(type({ format: "'xml' | 'json'", competition: 'string', date: 'string' }))
    .output(type(BoxScoreSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFormatBoxScoresDeltaDateMinutes: t.procedure
    .input(type({ format: "'xml' | 'json'", date: 'string', minutes: 'string' }))
    .output(type(BoxScoreSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFormatBoxScoresDeltaByCompetitionCompetitionDateMinutes: t.procedure
    .input(
      type({ format: "'xml' | 'json'", competition: 'string', date: 'string', minutes: 'string' }),
    )
    .output(type(BoxScoreSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFormatCompetitionDetailsCompetition: t.procedure
    .input(type({ format: "'xml' | 'json'", competition: 'string' }))
    .output(CompetitionDetailSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFormatCompetitionHierarchy: t.procedure
    .input(type({ format: "'xml' | 'json'" }))
    .output(type(AreaSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFormatCompetitions: t.procedure
    .input(type({ format: "'xml' | 'json'" }))
    .output(type(CompetitionSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFormatDfsSlatesByDateDate: t.procedure
    .input(type({ format: "'json' | 'xml'", date: 'string' }))
    .output(type(DfsSlateSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFormatGamesByDateDate: t.procedure
    .input(type({ format: "'xml' | 'json'", date: 'string' }))
    .output(type(GameSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFormatHistoricalMemberships: t.procedure
    .input(type({ format: "'xml' | 'json'" }))
    .output(type(MembershipSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFormatHistoricalMembershipsByCompetitionCompetition: t.procedure
    .input(type({ format: "'xml' | 'json'", competition: 'string' }))
    .output(type(MembershipSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFormatHistoricalMembershipsByTeamTeamid: t.procedure
    .input(type({ format: "'xml' | 'json'", teamid: 'string' }))
    .output(type(MembershipSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFormatMembershipsByCompetitionCompetition: t.procedure
    .input(type({ format: "'xml' | 'json'", competition: 'string' }))
    .output(type(MembershipSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFormatMembershipsByTeamTeamid: t.procedure
    .input(type({ format: "'xml' | 'json'", teamid: 'string' }))
    .output(type(MembershipSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFormatPlayerPlayerid: t.procedure
    .input(type({ format: "'xml' | 'json'", playerid: 'string' }))
    .output(PlayerSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFormatPlayerGameStatsByDateDate: t.procedure
    .input(type({ format: "'xml' | 'json'", date: 'string' }))
    .output(type(PlayerGameSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFormatPlayerGameStatsByPlayerDatePlayerid: t.procedure
    .input(type({ format: "'xml' | 'json'", date: 'string', playerid: 'string' }))
    .output(type(PlayerGameSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFormatPlayerSeasonStatsRoundid: t.procedure
    .input(type({ format: "'xml' | 'json'", roundid: 'string' }))
    .output(type(PlayerSeasonSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFormatPlayerSeasonStatsByPlayerRoundidPlayerid: t.procedure
    .input(type({ format: "'xml' | 'json'", roundid: 'string', playerid: 'string' }))
    .output(type(PlayerSeasonSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFormatPlayerSeasonStatsByTeamRoundidTeam: t.procedure
    .input(type({ format: "'xml' | 'json'", roundid: 'string', team: 'string' }))
    .output(type(PlayerSeasonSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFormatPlayers: t.procedure
    .input(type({ format: "'xml' | 'json'" }))
    .output(type(PlayerSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFormatPlayersByTeamTeamid: t.procedure
    .input(type({ format: "'xml' | 'json'", teamid: 'string' }))
    .output(type(PlayerSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFormatRecentlyChangedMembershipsDays: t.procedure
    .input(type({ format: "'xml' | 'json'", days: 'string' }))
    .output(type(MembershipSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFormatScheduleRoundid: t.procedure
    .input(type({ format: "'xml' | 'json'", roundid: 'string' }))
    .output(type(GameSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFormatSeasonTeamsSeasonid: t.procedure
    .input(type({ format: "'xml' | 'json'", seasonid: 'string' }))
    .output(type(SeasonTeamSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFormatStandingsRoundid: t.procedure
    .input(type({ format: "'xml' | 'json'", roundid: 'string' }))
    .output(type(StandingSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFormatTeamGameStatsByDateDate: t.procedure
    .input(type({ format: "'xml' | 'json'", date: 'string' }))
    .output(type(TeamGameSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFormatTeamSeasonStatsRoundid: t.procedure
    .input(type({ format: "'xml' | 'json'", roundid: 'string' }))
    .output(type(TeamSeasonSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFormatTeams: t.procedure
    .input(type({ format: "'xml' | 'json'" }))
    .output(type(TeamSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFormatUpcomingDfsSlatesByCompetitionCompetitionId: t.procedure
    .input(type({ format: "'json' | 'xml'", competitionId: 'string' }))
    .output(type(DfsSlateSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFormatUpcomingScheduleByPlayerPlayerid: t.procedure
    .input(type({ format: "'xml' | 'json'", playerid: 'string' }))
    .output(type(GameSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFormatVenues: t.procedure
    .input(type({ format: "'xml' | 'json'" }))
    .output(type(VenueSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
