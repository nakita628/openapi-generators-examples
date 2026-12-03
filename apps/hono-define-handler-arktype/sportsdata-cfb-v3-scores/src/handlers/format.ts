import { Hono } from 'hono'
import {
  getFormatAreAnyGamesInProgressHandler,
  getFormatCurrentSeasonHandler,
  getFormatCurrentSeasonDetailsHandler,
  getFormatCurrentSeasonTypeHandler,
  getFormatCurrentWeekHandler,
  getFormatGamesSeasonHandler,
  getFormatGamesByDateDateHandler,
  getFormatGamesByWeekSeasonWeekHandler,
  getFormatInjuredPlayersHandler,
  getFormatLeagueHierarchyHandler,
  getFormatPlayerPlayeridHandler,
  getFormatPlayersHandler,
  getFormatPlayersTeamHandler,
  getFormatStadiumsHandler,
  getFormatTeamGameStatsBySeasonSeasonTeamidNumberofgamesHandler,
  getFormatTeamGameStatsByWeekSeasonWeekHandler,
  getFormatTeamSeasonStatsSeasonHandler,
  getFormatTeamsHandler,
} from '../routes'

export const formatHandler = new Hono()
  .get(
    '/:format/AreAnyGamesInProgress',
    getFormatAreAnyGamesInProgressHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/:format/CurrentSeason',
    getFormatCurrentSeasonHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/:format/CurrentSeasonDetails',
    getFormatCurrentSeasonDetailsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/:format/CurrentSeasonType',
    getFormatCurrentSeasonTypeHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/:format/CurrentWeek',
    getFormatCurrentWeekHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/:format/Games/:season',
    getFormatGamesSeasonHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/:format/GamesByDate/:date',
    getFormatGamesByDateDateHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/:format/GamesByWeek/:season/:week',
    getFormatGamesByWeekSeasonWeekHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/:format/InjuredPlayers',
    getFormatInjuredPlayersHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/:format/LeagueHierarchy',
    getFormatLeagueHierarchyHandler(async (c, { param }) => { throw new Error('Not implemented') }),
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
    '/:format/Players/:team',
    getFormatPlayersTeamHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/:format/Stadiums',
    getFormatStadiumsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/:format/TeamGameStatsBySeason/:season/:teamid/:numberofgames',
    getFormatTeamGameStatsBySeasonSeasonTeamidNumberofgamesHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/:format/TeamGameStatsByWeek/:season/:week',
    getFormatTeamGameStatsByWeekSeasonWeekHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/:format/TeamSeasonStats/:season',
    getFormatTeamSeasonStatsSeasonHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/:format/Teams',
    getFormatTeamsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
