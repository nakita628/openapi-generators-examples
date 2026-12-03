import { Hono } from 'hono'
import {
  getFormatDepthChartsHandler,
  getFormatDfsSlatesByDateDateHandler,
  getFormatInjuredPlayersHandler,
  getFormatPlayerGameProjectionStatsByDateDateHandler,
  getFormatPlayerGameProjectionStatsByPlayerDatePlayeridHandler,
  getFormatPlayerSeasonProjectionStatsSeasonHandler,
  getFormatPlayerSeasonProjectionStatsByPlayerSeasonPlayeridHandler,
  getFormatPlayerSeasonProjectionStatsByTeamSeasonTeamHandler,
  getFormatStartingLineupsByDateDateHandler,
} from '../routes'

export const formatHandler = new Hono()
  .get(
    '/:format/DepthCharts',
    getFormatDepthChartsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/:format/DfsSlatesByDate/:date',
    getFormatDfsSlatesByDateDateHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/:format/InjuredPlayers',
    getFormatInjuredPlayersHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/:format/PlayerGameProjectionStatsByDate/:date',
    getFormatPlayerGameProjectionStatsByDateDateHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/:format/PlayerGameProjectionStatsByPlayer/:date/:playerid',
    getFormatPlayerGameProjectionStatsByPlayerDatePlayeridHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/:format/PlayerSeasonProjectionStats/:season',
    getFormatPlayerSeasonProjectionStatsSeasonHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/:format/PlayerSeasonProjectionStatsByPlayer/:season/:playerid',
    getFormatPlayerSeasonProjectionStatsByPlayerSeasonPlayeridHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/:format/PlayerSeasonProjectionStatsByTeam/:season/:team',
    getFormatPlayerSeasonProjectionStatsByTeamSeasonTeamHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/:format/StartingLineupsByDate/:date',
    getFormatStartingLineupsByDateDateHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
