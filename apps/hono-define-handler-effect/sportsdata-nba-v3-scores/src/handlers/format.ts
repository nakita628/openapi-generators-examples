import { Hono } from 'hono'
import {
  getFormatAllTeamsHandler,
  getFormatAreAnyGamesInProgressHandler,
  getFormatCurrentSeasonHandler,
  getFormatDepthChartsHandler,
  getFormatFreeAgentsHandler,
  getFormatGamesSeasonHandler,
  getFormatGamesByDateDateHandler,
  getFormatNewsHandler,
  getFormatNewsByDateDateHandler,
  getFormatNewsByPlayerIDPlayeridHandler,
  getFormatPlayerPlayeridHandler,
  getFormatPlayersHandler,
  getFormatPlayersTeamHandler,
  getFormatRefereesHandler,
  getFormatStadiumsHandler,
  getFormatStandingsSeasonHandler,
  getFormatTeamGameStatsByDateDateHandler,
  getFormatTeamGameStatsBySeasonSeasonTeamidNumberofgamesHandler,
  getFormatTeamSeasonStatsSeasonHandler,
  getFormatTeamsHandler,
} from '../routes'

export const formatHandler = new Hono()
  .get(
    '/:format/AllTeams',
    getFormatAllTeamsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/:format/AreAnyGamesInProgress',
    getFormatAreAnyGamesInProgressHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/:format/CurrentSeason',
    getFormatCurrentSeasonHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/:format/DepthCharts',
    getFormatDepthChartsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/:format/FreeAgents',
    getFormatFreeAgentsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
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
    '/:format/News',
    getFormatNewsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/:format/NewsByDate/:date',
    getFormatNewsByDateDateHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/:format/NewsByPlayerID/:playerid',
    getFormatNewsByPlayerIDPlayeridHandler(async (c, { param }) => { throw new Error('Not implemented') }),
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
    '/:format/Referees',
    getFormatRefereesHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/:format/Stadiums',
    getFormatStadiumsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/:format/Standings/:season',
    getFormatStandingsSeasonHandler(async (c, { param }) => { throw new Error('Not implemented') }),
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
    '/:format/TeamSeasonStats/:season',
    getFormatTeamSeasonStatsSeasonHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/:format/teams',
    getFormatTeamsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
