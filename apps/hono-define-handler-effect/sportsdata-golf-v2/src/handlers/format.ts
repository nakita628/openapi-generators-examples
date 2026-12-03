import { Hono } from 'hono'
import {
  getFormatCurrentSeasonHandler,
  getFormatDfsSlatesByTournamentTournamentidHandler,
  getFormatInjuriesHandler,
  getFormatInjuriesByHistoricalHandler,
  getFormatLeaderboardTournamentidHandler,
  getFormatNewsHandler,
  getFormatNewsByDateDateHandler,
  getFormatNewsByPlayerIDPlayeridHandler,
  getFormatPlayerPlayeridHandler,
  getFormatPlayerSeasonStatsSeasonHandler,
  getFormatPlayerTournamentProjectionStatsTournamentidHandler,
  getFormatPlayerTournamentStatsByPlayerTournamentidPlayeridHandler,
  getFormatPlayersHandler,
  getFormatTournamentsHandler,
  getFormatTournamentsSeasonHandler,
} from '../routes'

export const formatHandler = new Hono()
  .get(
    '/:format/CurrentSeason',
    getFormatCurrentSeasonHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/:format/DfsSlatesByTournament/:tournamentid',
    getFormatDfsSlatesByTournamentTournamentidHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/:format/Injuries',
    getFormatInjuriesHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/:format/InjuriesByHistorical',
    getFormatInjuriesByHistoricalHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/:format/Leaderboard/:tournamentid',
    getFormatLeaderboardTournamentidHandler(async (c, { param }) => { throw new Error('Not implemented') }),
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
    '/:format/PlayerSeasonStats/:season',
    getFormatPlayerSeasonStatsSeasonHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/:format/PlayerTournamentProjectionStats/:tournamentid',
    getFormatPlayerTournamentProjectionStatsTournamentidHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/:format/PlayerTournamentStatsByPlayer/:tournamentid/:playerid',
    getFormatPlayerTournamentStatsByPlayerTournamentidPlayeridHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/:format/Players',
    getFormatPlayersHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/:format/Tournaments',
    getFormatTournamentsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/:format/Tournaments/:season',
    getFormatTournamentsSeasonHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
