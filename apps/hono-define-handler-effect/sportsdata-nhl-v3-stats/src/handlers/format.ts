import { Hono } from 'hono'
import {
  getFormatAllTeamsHandler,
  getFormatAreAnyGamesInProgressHandler,
  getFormatBoxScoreGameidHandler,
  getFormatBoxScoresDateHandler,
  getFormatBoxScoresDeltaDateMinutesHandler,
  getFormatCurrentSeasonHandler,
  getFormatDfsSlatesByDateDateHandler,
  getFormatFreeAgentsHandler,
  getFormatGamesSeasonHandler,
  getFormatGamesByDateDateHandler,
  getFormatLinesBySeasonSeasonHandler,
  getFormatNewsHandler,
  getFormatNewsByDateDateHandler,
  getFormatNewsByPlayerIDPlayeridHandler,
  getFormatPlayerPlayeridHandler,
  getFormatPlayerGameStatsByDateDateHandler,
  getFormatPlayerGameStatsByPlayerDatePlayeridHandler,
  getFormatPlayerGameStatsBySeasonSeasonPlayeridNumberofgamesHandler,
  getFormatPlayerSeasonStatsSeasonHandler,
  getFormatPlayerSeasonStatsByPlayerSeasonPlayeridHandler,
  getFormatPlayerSeasonStatsByTeamSeasonTeamHandler,
  getFormatPlayersHandler,
  getFormatPlayersTeamHandler,
  getFormatStadiumsHandler,
  getFormatStandingsSeasonHandler,
  getFormatTeamGameStatsByDateDateHandler,
  getFormatTeamGameStatsBySeasonSeasonTeamidNumberofgamesHandler,
  getFormatTeamSeasonStatsSeasonHandler,
  getFormatTeamStatsAllowedByPositionSeasonHandler,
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
    '/:format/BoxScore/:gameid',
    getFormatBoxScoreGameidHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/:format/BoxScores/:date',
    getFormatBoxScoresDateHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/:format/BoxScoresDelta/:date/:minutes',
    getFormatBoxScoresDeltaDateMinutesHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/:format/CurrentSeason',
    getFormatCurrentSeasonHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/:format/DfsSlatesByDate/:date',
    getFormatDfsSlatesByDateDateHandler(async (c, { param }) => { throw new Error('Not implemented') }),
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
    '/:format/LinesBySeason/:season',
    getFormatLinesBySeasonSeasonHandler(async (c, { param }) => { throw new Error('Not implemented') }),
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
    '/:format/PlayerGameStatsByDate/:date',
    getFormatPlayerGameStatsByDateDateHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/:format/PlayerGameStatsByPlayer/:date/:playerid',
    getFormatPlayerGameStatsByPlayerDatePlayeridHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/:format/PlayerGameStatsBySeason/:season/:playerid/:numberofgames',
    getFormatPlayerGameStatsBySeasonSeasonPlayeridNumberofgamesHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/:format/PlayerSeasonStats/:season',
    getFormatPlayerSeasonStatsSeasonHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/:format/PlayerSeasonStatsByPlayer/:season/:playerid',
    getFormatPlayerSeasonStatsByPlayerSeasonPlayeridHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/:format/PlayerSeasonStatsByTeam/:season/:team',
    getFormatPlayerSeasonStatsByTeamSeasonTeamHandler(async (c, { param }) => { throw new Error('Not implemented') }),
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
    '/:format/TeamStatsAllowedByPosition/:season',
    getFormatTeamStatsAllowedByPositionSeasonHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/:format/teams',
    getFormatTeamsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
