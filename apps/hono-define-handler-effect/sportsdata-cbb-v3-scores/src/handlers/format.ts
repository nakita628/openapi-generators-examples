import { Hono } from 'hono'
import {
  getFormatAreAnyGamesInProgressHandler,
  getFormatCurrentSeasonHandler,
  getFormatGamesSeasonHandler,
  getFormatGamesByDateDateHandler,
  getFormatInjuredPlayersHandler,
  getFormatLeagueHierarchyHandler,
  getFormatPlayerPlayeridHandler,
  getFormatPlayersHandler,
  getFormatPlayersTeamHandler,
  getFormatStadiumsHandler,
  getFormatTeamGameStatsByDateDateHandler,
  getFormatTeamGameStatsBySeasonSeasonTeamidNumberofgamesHandler,
  getFormatTeamScheduleSeasonTeamHandler,
  getFormatTeamSeasonStatsSeasonHandler,
  getFormatTournamentSeasonHandler,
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
    '/:format/Games/:season',
    getFormatGamesSeasonHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/:format/GamesByDate/:date',
    getFormatGamesByDateDateHandler(async (c, { param }) => { throw new Error('Not implemented') }),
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
    '/:format/TeamGameStatsByDate/:date',
    getFormatTeamGameStatsByDateDateHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/:format/TeamGameStatsBySeason/:season/:teamid/:numberofgames',
    getFormatTeamGameStatsBySeasonSeasonTeamidNumberofgamesHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/:format/TeamSchedule/:season/:team',
    getFormatTeamScheduleSeasonTeamHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/:format/TeamSeasonStats/:season',
    getFormatTeamSeasonStatsSeasonHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/:format/Tournament/:season',
    getFormatTournamentSeasonHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/:format/teams',
    getFormatTeamsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
