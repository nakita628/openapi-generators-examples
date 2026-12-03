import { Hono } from 'hono'
import {
  getFormatActiveMembershipsHandler,
  getFormatAreasHandler,
  getFormatBoxScoreGameidHandler,
  getFormatBoxScoresDateHandler,
  getFormatBoxScoresByCompetitionCompetitionDateHandler,
  getFormatBoxScoresDeltaDateMinutesHandler,
  getFormatBoxScoresDeltaByCompetitionCompetitionDateMinutesHandler,
  getFormatCompetitionDetailsCompetitionHandler,
  getFormatCompetitionHierarchyHandler,
  getFormatCompetitionsHandler,
  getFormatDfsSlatesByDateDateHandler,
  getFormatGamesByDateDateHandler,
  getFormatHistoricalMembershipsHandler,
  getFormatHistoricalMembershipsByCompetitionCompetitionHandler,
  getFormatHistoricalMembershipsByTeamTeamidHandler,
  getFormatMembershipsByCompetitionCompetitionHandler,
  getFormatMembershipsByTeamTeamidHandler,
  getFormatPlayerPlayeridHandler,
  getFormatPlayerGameStatsByDateDateHandler,
  getFormatPlayerGameStatsByPlayerDatePlayeridHandler,
  getFormatPlayerSeasonStatsRoundidHandler,
  getFormatPlayerSeasonStatsByPlayerRoundidPlayeridHandler,
  getFormatPlayerSeasonStatsByTeamRoundidTeamHandler,
  getFormatPlayersHandler,
  getFormatPlayersByTeamTeamidHandler,
  getFormatRecentlyChangedMembershipsDaysHandler,
  getFormatScheduleRoundidHandler,
  getFormatSeasonTeamsSeasonidHandler,
  getFormatStandingsRoundidHandler,
  getFormatTeamGameStatsByDateDateHandler,
  getFormatTeamSeasonStatsRoundidHandler,
  getFormatTeamsHandler,
  getFormatUpcomingDfsSlatesByCompetitionCompetitionIdHandler,
  getFormatUpcomingScheduleByPlayerPlayeridHandler,
  getFormatVenuesHandler,
} from '../routes'

export const formatHandler = new Hono()
  .get(
    '/:format/ActiveMemberships',
    getFormatActiveMembershipsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/:format/Areas',
    getFormatAreasHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/:format/BoxScore/:gameid',
    getFormatBoxScoreGameidHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/:format/BoxScores/:date',
    getFormatBoxScoresDateHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/:format/BoxScoresByCompetition/:competition/:date',
    getFormatBoxScoresByCompetitionCompetitionDateHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/:format/BoxScoresDelta/:date/:minutes',
    getFormatBoxScoresDeltaDateMinutesHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/:format/BoxScoresDeltaByCompetition/:competition/:date/:minutes',
    getFormatBoxScoresDeltaByCompetitionCompetitionDateMinutesHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/:format/CompetitionDetails/:competition',
    getFormatCompetitionDetailsCompetitionHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/:format/CompetitionHierarchy',
    getFormatCompetitionHierarchyHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/:format/Competitions',
    getFormatCompetitionsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/:format/DfsSlatesByDate/:date',
    getFormatDfsSlatesByDateDateHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/:format/GamesByDate/:date',
    getFormatGamesByDateDateHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/:format/HistoricalMemberships',
    getFormatHistoricalMembershipsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/:format/HistoricalMembershipsByCompetition/:competition',
    getFormatHistoricalMembershipsByCompetitionCompetitionHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/:format/HistoricalMembershipsByTeam/:teamid',
    getFormatHistoricalMembershipsByTeamTeamidHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/:format/MembershipsByCompetition/:competition',
    getFormatMembershipsByCompetitionCompetitionHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/:format/MembershipsByTeam/:teamid',
    getFormatMembershipsByTeamTeamidHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/:format/Player/:playerid',
    getFormatPlayerPlayeridHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/:format/PlayerGameStatsByDate/:date',
    getFormatPlayerGameStatsByDateDateHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/:format/PlayerGameStatsByPlayer/:date/:playerid',
    getFormatPlayerGameStatsByPlayerDatePlayeridHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/:format/PlayerSeasonStats/:roundid',
    getFormatPlayerSeasonStatsRoundidHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/:format/PlayerSeasonStatsByPlayer/:roundid/:playerid',
    getFormatPlayerSeasonStatsByPlayerRoundidPlayeridHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/:format/PlayerSeasonStatsByTeam/:roundid/:team',
    getFormatPlayerSeasonStatsByTeamRoundidTeamHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/:format/Players',
    getFormatPlayersHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/:format/PlayersByTeam/:teamid',
    getFormatPlayersByTeamTeamidHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/:format/RecentlyChangedMemberships/:days',
    getFormatRecentlyChangedMembershipsDaysHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/:format/Schedule/:roundid',
    getFormatScheduleRoundidHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/:format/SeasonTeams/:seasonid',
    getFormatSeasonTeamsSeasonidHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/:format/Standings/:roundid',
    getFormatStandingsRoundidHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/:format/TeamGameStatsByDate/:date',
    getFormatTeamGameStatsByDateDateHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/:format/TeamSeasonStats/:roundid',
    getFormatTeamSeasonStatsRoundidHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/:format/Teams',
    getFormatTeamsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/:format/UpcomingDfsSlatesByCompetition/:competitionId',
    getFormatUpcomingDfsSlatesByCompetitionCompetitionIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/:format/UpcomingScheduleByPlayer/:playerid',
    getFormatUpcomingScheduleByPlayerPlayeridHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/:format/Venues',
    getFormatVenuesHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
