import { Hono } from 'hono'
import {
  getFormatActiveMembershipsHandler,
  getFormatAreasHandler,
  getFormatCanceledMembershipsHandler,
  getFormatCompetitionDetailsCompetitionHandler,
  getFormatCompetitionHierarchyHandler,
  getFormatCompetitionsHandler,
  getFormatGamesByDateDateHandler,
  getFormatHistoricalMembershipsHandler,
  getFormatHistoricalMembershipsByCompetitionCompetitionHandler,
  getFormatHistoricalMembershipsByTeamTeamidHandler,
  getFormatMembershipsByCompetitionCompetitionHandler,
  getFormatMembershipsByTeamTeamidHandler,
  getFormatPlayerPlayeridHandler,
  getFormatPlayersHandler,
  getFormatPlayersByTeamTeamidHandler,
  getFormatRecentlyChangedMembershipsDaysHandler,
  getFormatScheduleRoundidHandler,
  getFormatSeasonTeamsSeasonidHandler,
  getFormatStandingsRoundidHandler,
  getFormatTeamGameStatsByDateDateHandler,
  getFormatTeamSeasonStatsRoundidHandler,
  getFormatTeamsHandler,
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
    '/:format/CanceledMemberships',
    getFormatCanceledMembershipsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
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
    '/:format/UpcomingScheduleByPlayer/:playerid',
    getFormatUpcomingScheduleByPlayerPlayeridHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/:format/Venues',
    getFormatVenuesHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
