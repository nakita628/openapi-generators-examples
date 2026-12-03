import { Hono } from 'hono'
import {
  getFormatAllTeamsHandler,
  getFormatAreAnyGamesInProgressHandler,
  getFormatByesSeasonHandler,
  getFormatCurrentSeasonHandler,
  getFormatCurrentWeekHandler,
  getFormatDepthChartsHandler,
  getFormatFreeAgentsHandler,
  getFormatGameStatsSeasonHandler,
  getFormatGameStatsByWeekSeasonWeekHandler,
  getFormatLastCompletedSeasonHandler,
  getFormatLastCompletedWeekHandler,
  getFormatNewsHandler,
  getFormatNewsByDateDateHandler,
  getFormatNewsByPlayerIDPlayeridHandler,
  getFormatNewsByTeamTeamHandler,
  getFormatPingSecondsHandler,
  getFormatPlayerPlayeridHandler,
  getFormatPlayersHandler,
  getFormatPlayersTeamHandler,
  getFormatRefereesHandler,
  getFormatRookiesSeasonHandler,
  getFormatSchedulesSeasonHandler,
  getFormatScoresSeasonHandler,
  getFormatScoresByDateDateHandler,
  getFormatScoresByWeekSeasonWeekHandler,
  getFormatSimulatedScoresNumberofplaysHandler,
  getFormatStadiumsHandler,
  getFormatStandingsSeasonHandler,
  getFormatTeamGameStatsSeasonWeekHandler,
  getFormatTeamGameStatsBySeasonSeasonTeamidNumberofgamesHandler,
  getFormatTeamSeasonStatsSeasonHandler,
  getFormatTeamsHandler,
  getFormatTeamsSeasonHandler,
  getFormatTimeframesTypeHandler,
  getFormatUpcomingSeasonHandler,
  getFormatUpcomingWeekHandler,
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
    '/:format/Byes/:season',
    getFormatByesSeasonHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/:format/CurrentSeason',
    getFormatCurrentSeasonHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/:format/CurrentWeek',
    getFormatCurrentWeekHandler(async (c, { param }) => { throw new Error('Not implemented') }),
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
    '/:format/GameStats/:season',
    getFormatGameStatsSeasonHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/:format/GameStatsByWeek/:season/:week',
    getFormatGameStatsByWeekSeasonWeekHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/:format/LastCompletedSeason',
    getFormatLastCompletedSeasonHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/:format/LastCompletedWeek',
    getFormatLastCompletedWeekHandler(async (c, { param }) => { throw new Error('Not implemented') }),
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
    '/:format/NewsByTeam/:team',
    getFormatNewsByTeamTeamHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/:format/Ping/:seconds',
    getFormatPingSecondsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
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
    '/:format/Rookies/:season',
    getFormatRookiesSeasonHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/:format/Schedules/:season',
    getFormatSchedulesSeasonHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/:format/Scores/:season',
    getFormatScoresSeasonHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/:format/ScoresByDate/:date',
    getFormatScoresByDateDateHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/:format/ScoresByWeek/:season/:week',
    getFormatScoresByWeekSeasonWeekHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/:format/SimulatedScores/:numberofplays',
    getFormatSimulatedScoresNumberofplaysHandler(async (c, { param }) => { throw new Error('Not implemented') }),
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
    '/:format/TeamGameStats/:season/:week',
    getFormatTeamGameStatsSeasonWeekHandler(async (c, { param }) => { throw new Error('Not implemented') }),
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
    '/:format/Teams',
    getFormatTeamsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/:format/Teams/:season',
    getFormatTeamsSeasonHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/:format/Timeframes/:type',
    getFormatTimeframesTypeHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/:format/UpcomingSeason',
    getFormatUpcomingSeasonHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/:format/UpcomingWeek',
    getFormatUpcomingWeekHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
