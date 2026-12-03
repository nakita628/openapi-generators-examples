import { Hono } from 'hono'
import {
  getFormatActiveMembershipsHandler,
  getFormatAreasHandler,
  getFormatBoxScoreGameidHandler,
  getFormatBoxScoresDateHandler,
  getFormatChampionsHandler,
  getFormatCompetitionDetailsCompetitionidHandler,
  getFormatCompetitionsHandler,
  getFormatGamesByDateDateHandler,
  getFormatHistoricalMembershipsHandler,
  getFormatHistoricalMembershipsByTeamTeamidHandler,
  getFormatItemsHandler,
  getFormatMembershipsByTeamTeamidHandler,
  getFormatPlayerPlayeridHandler,
  getFormatPlayersHandler,
  getFormatPlayersByTeamTeamidHandler,
  getFormatScheduleRoundidHandler,
  getFormatSeasonTeamsSeasonidHandler,
  getFormatSpellsHandler,
  getFormatStandingsRoundidHandler,
  getFormatTeamsHandler,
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
    '/:format/Champions',
    getFormatChampionsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/:format/CompetitionDetails/:competitionid',
    getFormatCompetitionDetailsCompetitionidHandler(async (c, { param }) => { throw new Error('Not implemented') }),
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
    '/:format/HistoricalMembershipsByTeam/:teamid',
    getFormatHistoricalMembershipsByTeamTeamidHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/:format/Items',
    getFormatItemsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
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
    '/:format/Schedule/:roundid',
    getFormatScheduleRoundidHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/:format/SeasonTeams/:seasonid',
    getFormatSeasonTeamsSeasonidHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/:format/Spells',
    getFormatSpellsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/:format/Standings/:roundid',
    getFormatStandingsRoundidHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/:format/Teams',
    getFormatTeamsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/:format/Venues',
    getFormatVenuesHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
