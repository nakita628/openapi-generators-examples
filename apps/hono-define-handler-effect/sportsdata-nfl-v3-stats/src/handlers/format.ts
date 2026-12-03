import { Hono } from 'hono'
import {
  getFormatActiveBoxScoresHandler,
  getFormatAllTeamsHandler,
  getFormatAreAnyGamesInProgressHandler,
  getFormatBoxScoreSeasonWeekHometeamHandler,
  getFormatBoxScoreByScoreIDV3ScoreidHandler,
  getFormatBoxScoreV3SeasonWeekHometeamHandler,
  getFormatBoxScoresSeasonWeekHandler,
  getFormatBoxScoresDeltaSeasonWeekMinutesHandler,
  getFormatBoxScoresDeltaV3SeasonWeekPlayerstoincludeMinutesHandler,
  getFormatByesSeasonHandler,
  getFormatCurrentSeasonHandler,
  getFormatCurrentWeekHandler,
  getFormatDailyFantasyPlayersDateHandler,
  getFormatDailyFantasyPointsDateHandler,
  getFormatDfsSlatesByDateDateHandler,
  getFormatDfsSlatesByWeekSeasonWeekHandler,
  getFormatFantasyDefenseByGameSeasonWeekHandler,
  getFormatFantasyDefenseByGameByTeamSeasonWeekTeamHandler,
  getFormatFantasyDefenseBySeasonSeasonHandler,
  getFormatFantasyDefenseBySeasonByTeamSeasonTeamHandler,
  getFormatFantasyPlayersHandler,
  getFormatFantasyPlayersIDPHandler,
  getFormatFinalBoxScoresHandler,
  getFormatFreeAgentsHandler,
  getFormatGameLeagueLeadersSeasonWeekPositionColumnHandler,
  getFormatGameStatsSeasonHandler,
  getFormatGameStatsByWeekSeasonWeekHandler,
  getFormatInjuriesSeasonWeekHandler,
  getFormatInjuriesSeasonWeekTeamHandler,
  getFormatLastCompletedSeasonHandler,
  getFormatLastCompletedWeekHandler,
  getFormatLiveBoxScoresHandler,
  getFormatNewsHandler,
  getFormatNewsByDateDateHandler,
  getFormatNewsByPlayerIDPlayeridHandler,
  getFormatNewsByTeamTeamHandler,
  getFormatPlayerPlayeridHandler,
  getFormatPlayerGameRedZoneInsideFiveStatsSeasonWeekHandler,
  getFormatPlayerGameRedZoneInsideTenStatsSeasonWeekHandler,
  getFormatPlayerGameRedZoneStatsSeasonWeekHandler,
  getFormatPlayerGameStatsByPlayerIDSeasonWeekPlayeridHandler,
  getFormatPlayerGameStatsBySeasonSeasonPlayeridNumberofgamesHandler,
  getFormatPlayerGameStatsByTeamSeasonWeekTeamHandler,
  getFormatPlayerGameStatsByWeekSeasonWeekHandler,
  getFormatPlayerGameStatsByWeekDeltaSeasonWeekMinutesHandler,
  getFormatPlayerGameStatsDeltaMinutesHandler,
  getFormatPlayerOwnershipSeasonWeekHandler,
  getFormatPlayerSeasonRedZoneInsideFiveStatsSeasonHandler,
  getFormatPlayerSeasonRedZoneInsideTenStatsSeasonHandler,
  getFormatPlayerSeasonRedZoneStatsSeasonHandler,
  getFormatPlayerSeasonStatsSeasonHandler,
  getFormatPlayerSeasonStatsByPlayerIDSeasonPlayeridHandler,
  getFormatPlayerSeasonStatsByTeamSeasonTeamHandler,
  getFormatPlayerSeasonThirdDownStatsSeasonHandler,
  getFormatPlayersHandler,
  getFormatPlayersTeamHandler,
  getFormatProBowlersSeasonHandler,
  getFormatRecentlyUpdatedBoxScoresMinutesHandler,
  getFormatRookiesSeasonHandler,
  getFormatSchedulesSeasonHandler,
  getFormatScoresSeasonHandler,
  getFormatScoresByDateDateHandler,
  getFormatScoresByWeekSeasonWeekHandler,
  getFormatSeasonLeagueLeadersSeasonPositionColumnHandler,
  getFormatSimulatedBoxScoresV3NumberofplaysHandler,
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
    '/:format/ActiveBoxScores',
    getFormatActiveBoxScoresHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/:format/AllTeams',
    getFormatAllTeamsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/:format/AreAnyGamesInProgress',
    getFormatAreAnyGamesInProgressHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/:format/BoxScore/:season/:week/:hometeam',
    getFormatBoxScoreSeasonWeekHometeamHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/:format/BoxScoreByScoreIDV3/:scoreid',
    getFormatBoxScoreByScoreIDV3ScoreidHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/:format/BoxScoreV3/:season/:week/:hometeam',
    getFormatBoxScoreV3SeasonWeekHometeamHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/:format/BoxScores/:season/:week',
    getFormatBoxScoresSeasonWeekHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/:format/BoxScoresDelta/:season/:week/:minutes',
    getFormatBoxScoresDeltaSeasonWeekMinutesHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/:format/BoxScoresDeltaV3/:season/:week/:playerstoinclude/:minutes',
    getFormatBoxScoresDeltaV3SeasonWeekPlayerstoincludeMinutesHandler(async (c, { param }) => { throw new Error('Not implemented') }),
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
    '/:format/DailyFantasyPlayers/:date',
    getFormatDailyFantasyPlayersDateHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/:format/DailyFantasyPoints/:date',
    getFormatDailyFantasyPointsDateHandler(async (c, { param }) => { throw new Error('Not implemented') }),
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
    '/:format/FantasyDefenseByGame/:season/:week',
    getFormatFantasyDefenseByGameSeasonWeekHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/:format/FantasyDefenseByGameByTeam/:season/:week/:team',
    getFormatFantasyDefenseByGameByTeamSeasonWeekTeamHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/:format/FantasyDefenseBySeason/:season',
    getFormatFantasyDefenseBySeasonSeasonHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/:format/FantasyDefenseBySeasonByTeam/:season/:team',
    getFormatFantasyDefenseBySeasonByTeamSeasonTeamHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/:format/FantasyPlayers',
    getFormatFantasyPlayersHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/:format/FantasyPlayersIDP',
    getFormatFantasyPlayersIDPHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/:format/FinalBoxScores',
    getFormatFinalBoxScoresHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/:format/FreeAgents',
    getFormatFreeAgentsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/:format/GameLeagueLeaders/:season/:week/:position/:column',
    getFormatGameLeagueLeadersSeasonWeekPositionColumnHandler(async (c, { param }) => { throw new Error('Not implemented') }),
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
    '/:format/Injuries/:season/:week',
    getFormatInjuriesSeasonWeekHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/:format/Injuries/:season/:week/:team',
    getFormatInjuriesSeasonWeekTeamHandler(async (c, { param }) => { throw new Error('Not implemented') }),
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
    '/:format/LiveBoxScores',
    getFormatLiveBoxScoresHandler(async (c, { param }) => { throw new Error('Not implemented') }),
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
    '/:format/Player/:playerid',
    getFormatPlayerPlayeridHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/:format/PlayerGameRedZoneInsideFiveStats/:season/:week',
    getFormatPlayerGameRedZoneInsideFiveStatsSeasonWeekHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/:format/PlayerGameRedZoneInsideTenStats/:season/:week',
    getFormatPlayerGameRedZoneInsideTenStatsSeasonWeekHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/:format/PlayerGameRedZoneStats/:season/:week',
    getFormatPlayerGameRedZoneStatsSeasonWeekHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/:format/PlayerGameStatsByPlayerID/:season/:week/:playerid',
    getFormatPlayerGameStatsByPlayerIDSeasonWeekPlayeridHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/:format/PlayerGameStatsBySeason/:season/:playerid/:numberofgames',
    getFormatPlayerGameStatsBySeasonSeasonPlayeridNumberofgamesHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/:format/PlayerGameStatsByTeam/:season/:week/:team',
    getFormatPlayerGameStatsByTeamSeasonWeekTeamHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/:format/PlayerGameStatsByWeek/:season/:week',
    getFormatPlayerGameStatsByWeekSeasonWeekHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/:format/PlayerGameStatsByWeekDelta/:season/:week/:minutes',
    getFormatPlayerGameStatsByWeekDeltaSeasonWeekMinutesHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/:format/PlayerGameStatsDelta/:minutes',
    getFormatPlayerGameStatsDeltaMinutesHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/:format/PlayerOwnership/:season/:week',
    getFormatPlayerOwnershipSeasonWeekHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/:format/PlayerSeasonRedZoneInsideFiveStats/:season',
    getFormatPlayerSeasonRedZoneInsideFiveStatsSeasonHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/:format/PlayerSeasonRedZoneInsideTenStats/:season',
    getFormatPlayerSeasonRedZoneInsideTenStatsSeasonHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/:format/PlayerSeasonRedZoneStats/:season',
    getFormatPlayerSeasonRedZoneStatsSeasonHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/:format/PlayerSeasonStats/:season',
    getFormatPlayerSeasonStatsSeasonHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/:format/PlayerSeasonStatsByPlayerID/:season/:playerid',
    getFormatPlayerSeasonStatsByPlayerIDSeasonPlayeridHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/:format/PlayerSeasonStatsByTeam/:season/:team',
    getFormatPlayerSeasonStatsByTeamSeasonTeamHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/:format/PlayerSeasonThirdDownStats/:season',
    getFormatPlayerSeasonThirdDownStatsSeasonHandler(async (c, { param }) => { throw new Error('Not implemented') }),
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
    '/:format/ProBowlers/:season',
    getFormatProBowlersSeasonHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/:format/RecentlyUpdatedBoxScores/:minutes',
    getFormatRecentlyUpdatedBoxScoresMinutesHandler(async (c, { param }) => { throw new Error('Not implemented') }),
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
    '/:format/SeasonLeagueLeaders/:season/:position/:column',
    getFormatSeasonLeagueLeadersSeasonPositionColumnHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/:format/SimulatedBoxScoresV3/:numberofplays',
    getFormatSimulatedBoxScoresV3NumberofplaysHandler(async (c, { param }) => { throw new Error('Not implemented') }),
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
