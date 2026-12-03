import { Hono } from 'hono'
import {
  getFormatDfsSlateOwnershipProjectionsBySlateIDSlateIdHandler,
  getFormatDfsSlatesByDateDateHandler,
  getFormatDfsSlatesByWeekSeasonWeekHandler,
  getFormatFantasyDefenseProjectionsByGameSeasonWeekHandler,
  getFormatFantasyDefenseProjectionsBySeasonSeasonHandler,
  getFormatIdpPlayerGameProjectionStatsByPlayerIDSeasonWeekPlayeridHandler,
  getFormatIdpPlayerGameProjectionStatsByTeamSeasonWeekTeamHandler,
  getFormatIdpPlayerGameProjectionStatsByWeekSeasonWeekHandler,
  getFormatInjuredPlayersHandler,
  getFormatPlayerGameProjectionStatsByPlayerIDSeasonWeekPlayeridHandler,
  getFormatPlayerGameProjectionStatsByTeamSeasonWeekTeamHandler,
  getFormatPlayerGameProjectionStatsByWeekSeasonWeekHandler,
  getFormatPlayerSeasonProjectionStatsSeasonHandler,
  getFormatPlayerSeasonProjectionStatsByPlayerIDSeasonPlayeridHandler,
  getFormatPlayerSeasonProjectionStatsByTeamSeasonTeamHandler,
  getFormatUpcomingDfsSlateOwnershipProjectionsHandler,
} from '../routes'

export const formatHandler = new Hono()
  .get(
    '/:format/DfsSlateOwnershipProjectionsBySlateID/:slateId',
    getFormatDfsSlateOwnershipProjectionsBySlateIDSlateIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/:format/DfsSlatesByDate/:date',
    getFormatDfsSlatesByDateDateHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/:format/DfsSlatesByWeek/:season/:week',
    getFormatDfsSlatesByWeekSeasonWeekHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/:format/FantasyDefenseProjectionsByGame/:season/:week',
    getFormatFantasyDefenseProjectionsByGameSeasonWeekHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/:format/FantasyDefenseProjectionsBySeason/:season',
    getFormatFantasyDefenseProjectionsBySeasonSeasonHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/:format/IdpPlayerGameProjectionStatsByPlayerID/:season/:week/:playerid',
    getFormatIdpPlayerGameProjectionStatsByPlayerIDSeasonWeekPlayeridHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/:format/IdpPlayerGameProjectionStatsByTeam/:season/:week/:team',
    getFormatIdpPlayerGameProjectionStatsByTeamSeasonWeekTeamHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/:format/IdpPlayerGameProjectionStatsByWeek/:season/:week',
    getFormatIdpPlayerGameProjectionStatsByWeekSeasonWeekHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/:format/InjuredPlayers',
    getFormatInjuredPlayersHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/:format/PlayerGameProjectionStatsByPlayerID/:season/:week/:playerid',
    getFormatPlayerGameProjectionStatsByPlayerIDSeasonWeekPlayeridHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/:format/PlayerGameProjectionStatsByTeam/:season/:week/:team',
    getFormatPlayerGameProjectionStatsByTeamSeasonWeekTeamHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/:format/PlayerGameProjectionStatsByWeek/:season/:week',
    getFormatPlayerGameProjectionStatsByWeekSeasonWeekHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/:format/PlayerSeasonProjectionStats/:season',
    getFormatPlayerSeasonProjectionStatsSeasonHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/:format/PlayerSeasonProjectionStatsByPlayerID/:season/:playerid',
    getFormatPlayerSeasonProjectionStatsByPlayerIDSeasonPlayeridHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/:format/PlayerSeasonProjectionStatsByTeam/:season/:team',
    getFormatPlayerSeasonProjectionStatsByTeamSeasonTeamHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/:format/UpcomingDfsSlateOwnershipProjections',
    getFormatUpcomingDfsSlateOwnershipProjectionsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
