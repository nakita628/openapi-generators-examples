import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const formatHandler = new Hono()
  .get(
    '/:format/ActiveBoxScores',
    sValidator('param', type({ format: "'XML' | 'JSON'" })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/:format/AllTeams', sValidator('param', type({ format: 'string' })), (c) => { throw new Error('Not implemented') })
  .get(
    '/:format/AreAnyGamesInProgress',
    sValidator('param', type({ format: "'XML' | 'JSON'" })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/BoxScore/:season/:week/:hometeam',
    sValidator(
      'param',
      type({ format: "'XML' | 'JSON'", season: 'string', week: 'string', hometeam: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/BoxScoreByScoreIDV3/:scoreid',
    sValidator('param', type({ format: "'XML' | 'JSON'", scoreid: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/BoxScoreV3/:season/:week/:hometeam',
    sValidator(
      'param',
      type({ format: "'XML' | 'JSON'", season: 'string', week: 'string', hometeam: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/BoxScores/:season/:week',
    sValidator('param', type({ format: "'XML' | 'JSON'", season: 'string', week: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/BoxScoresDelta/:season/:week/:minutes',
    sValidator(
      'param',
      type({ format: "'XML' | 'JSON'", season: 'string', week: 'string', minutes: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/BoxScoresDeltaV3/:season/:week/:playerstoinclude/:minutes',
    sValidator(
      'param',
      type({
        format: "'XML' | 'JSON'",
        season: 'string',
        week: 'string',
        playerstoinclude: "'all' | 'fantasy' | 'idp'",
        minutes: 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/Byes/:season',
    sValidator('param', type({ format: 'string', season: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/:format/CurrentSeason', sValidator('param', type({ format: 'string' })), (c) => { throw new Error('Not implemented') })
  .get('/:format/CurrentWeek', sValidator('param', type({ format: 'string' })), (c) => { throw new Error('Not implemented') })
  .get(
    '/:format/DailyFantasyPlayers/:date',
    sValidator('param', type({ format: "'XML' | 'JSON'", date: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/DailyFantasyPoints/:date',
    sValidator('param', type({ format: "'XML' | 'JSON'", date: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/DfsSlatesByDate/:date',
    sValidator('param', type({ format: "'XML' | 'JSON'", date: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/DfsSlatesByWeek/:season/:week',
    sValidator('param', type({ format: "'XML' | 'JSON'", season: 'string', week: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/FantasyDefenseByGame/:season/:week',
    sValidator('param', type({ format: "'XML' | 'JSON'", season: 'string', week: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/FantasyDefenseByGameByTeam/:season/:week/:team',
    sValidator(
      'param',
      type({ format: "'XML' | 'JSON'", season: 'string', week: 'string', team: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/FantasyDefenseBySeason/:season',
    sValidator('param', type({ format: "'XML' | 'JSON'", season: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/FantasyDefenseBySeasonByTeam/:season/:team',
    sValidator('param', type({ format: "'XML' | 'JSON'", season: 'string', team: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/FantasyPlayers',
    sValidator('param', type({ format: "'XML' | 'JSON'" })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/FantasyPlayersIDP',
    sValidator('param', type({ format: "'XML' | 'JSON'" })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/FinalBoxScores',
    sValidator('param', type({ format: "'XML' | 'JSON'" })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/:format/FreeAgents', sValidator('param', type({ format: "'XML' | 'JSON'" })), (c) => { throw new Error('Not implemented') })
  .get(
    '/:format/GameLeagueLeaders/:season/:week/:position/:column',
    sValidator(
      'param',
      type({
        format: "'XML' | 'JSON'",
        season: 'string',
        week: 'string',
        position:
          "'ALL' | 'OFFENSE' | 'QB' | 'RB' | 'WR' | 'TE' | 'DEFENSE' | 'DL' | 'LB' | 'DB' | 'K'",
        column:
          "'FantasyPoints' | 'PassingYards' | 'RushingYards' | 'Receptions' | 'Sacks' | 'Interceptions' | 'Touchdowns'",
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/GameStats/:season',
    sValidator('param', type({ format: "'XML' | 'JSON'", season: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/GameStatsByWeek/:season/:week',
    sValidator('param', type({ format: "'XML' | 'JSON'", season: 'string', week: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/Injuries/:season/:week',
    sValidator('param', type({ format: "'XML' | 'JSON'", season: 'string', week: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/Injuries/:season/:week/:team',
    sValidator(
      'param',
      type({ format: "'XML' | 'JSON'", season: 'string', week: 'string', team: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/:format/LastCompletedSeason', sValidator('param', type({ format: 'string' })), (c) => { throw new Error('Not implemented') })
  .get('/:format/LastCompletedWeek', sValidator('param', type({ format: 'string' })), (c) => { throw new Error('Not implemented') })
  .get('/:format/LiveBoxScores', sValidator('param', type({ format: "'XML' | 'JSON'" })), (c) => { throw new Error('Not implemented') })
  .get('/:format/News', sValidator('param', type({ format: 'string' })), (c) => { throw new Error('Not implemented') })
  .get(
    '/:format/NewsByDate/:date',
    sValidator('param', type({ format: 'string', date: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/NewsByPlayerID/:playerid',
    sValidator('param', type({ format: 'string', playerid: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/NewsByTeam/:team',
    sValidator('param', type({ format: 'string', team: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/Player/:playerid',
    sValidator('param', type({ format: "'XML' | 'JSON'", playerid: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/PlayerGameRedZoneInsideFiveStats/:season/:week',
    sValidator('param', type({ format: "'XML' | 'JSON'", season: 'string', week: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/PlayerGameRedZoneInsideTenStats/:season/:week',
    sValidator('param', type({ format: "'XML' | 'JSON'", season: 'string', week: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/PlayerGameRedZoneStats/:season/:week',
    sValidator('param', type({ format: "'XML' | 'JSON'", season: 'string', week: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/PlayerGameStatsByPlayerID/:season/:week/:playerid',
    sValidator(
      'param',
      type({ format: "'XML' | 'JSON'", season: 'string', week: 'string', playerid: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/PlayerGameStatsBySeason/:season/:playerid/:numberofgames',
    sValidator(
      'param',
      type({
        format: "'JSON' | 'XML'",
        season: 'string',
        playerid: 'string',
        numberofgames: 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/PlayerGameStatsByTeam/:season/:week/:team',
    sValidator(
      'param',
      type({ format: "'XML' | 'JSON'", season: 'string', week: 'string', team: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/PlayerGameStatsByWeek/:season/:week',
    sValidator('param', type({ format: "'XML' | 'JSON'", season: 'string', week: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/PlayerGameStatsByWeekDelta/:season/:week/:minutes',
    sValidator(
      'param',
      type({ format: "'XML' | 'JSON'", season: 'string', week: 'string', minutes: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/PlayerGameStatsDelta/:minutes',
    sValidator('param', type({ format: "'XML' | 'JSON'", minutes: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/PlayerOwnership/:season/:week',
    sValidator('param', type({ format: "'XML' | 'JSON'", season: 'string', week: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/PlayerSeasonRedZoneInsideFiveStats/:season',
    sValidator('param', type({ format: "'XML' | 'JSON'", season: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/PlayerSeasonRedZoneInsideTenStats/:season',
    sValidator('param', type({ format: "'XML' | 'JSON'", season: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/PlayerSeasonRedZoneStats/:season',
    sValidator('param', type({ format: "'XML' | 'JSON'", season: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/PlayerSeasonStats/:season',
    sValidator('param', type({ format: "'XML' | 'JSON'", season: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/PlayerSeasonStatsByPlayerID/:season/:playerid',
    sValidator('param', type({ format: "'XML' | 'JSON'", season: 'string', playerid: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/PlayerSeasonStatsByTeam/:season/:team',
    sValidator('param', type({ format: "'XML' | 'JSON'", season: 'string', team: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/PlayerSeasonThirdDownStats/:season',
    sValidator('param', type({ format: "'XML' | 'JSON'", season: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/:format/Players', sValidator('param', type({ format: "'XML' | 'JSON'" })), (c) => { throw new Error('Not implemented') })
  .get(
    '/:format/Players/:team',
    sValidator('param', type({ format: "'XML' | 'JSON'", team: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/ProBowlers/:season',
    sValidator('param', type({ format: "'XML' | 'JSON'", season: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/RecentlyUpdatedBoxScores/:minutes',
    sValidator('param', type({ format: "'XML' | 'JSON'", minutes: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/Rookies/:season',
    sValidator('param', type({ format: 'string', season: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/Schedules/:season',
    sValidator('param', type({ format: 'string', season: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/Scores/:season',
    sValidator('param', type({ format: 'string', season: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/ScoresByDate/:date',
    sValidator('param', type({ format: 'string', date: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/ScoresByWeek/:season/:week',
    sValidator('param', type({ format: 'string', season: 'string', week: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/SeasonLeagueLeaders/:season/:position/:column',
    sValidator(
      'param',
      type({
        format: "'XML' | 'JSON'",
        season: 'string',
        position:
          "'ALL' | 'OFFENSE' | 'QB' | 'RB' | 'WR' | 'TE' | 'DEFENSE' | 'DL' | 'LB' | 'DB' | 'K'",
        column:
          "'FantasyPoints' | 'PassingYards' | 'RushingYards' | 'Receptions' | 'Sacks' | 'Interceptions' | 'Touchdowns'",
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/SimulatedBoxScoresV3/:numberofplays',
    sValidator('param', type({ format: "'XML' | 'JSON'", numberofplays: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/SimulatedScores/:numberofplays',
    sValidator('param', type({ format: "'XML' | 'JSON'", numberofplays: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/:format/Stadiums', sValidator('param', type({ format: 'string' })), (c) => { throw new Error('Not implemented') })
  .get(
    '/:format/Standings/:season',
    sValidator('param', type({ format: 'string', season: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/TeamGameStats/:season/:week',
    sValidator('param', type({ format: "'XML' | 'JSON'", season: 'string', week: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/TeamGameStatsBySeason/:season/:teamid/:numberofgames',
    sValidator(
      'param',
      type({
        format: "'JSON' | 'XML'",
        season: 'string',
        teamid: 'string',
        numberofgames: 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/TeamSeasonStats/:season',
    sValidator('param', type({ format: "'XML' | 'JSON'", season: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/:format/Teams', sValidator('param', type({ format: 'string' })), (c) => { throw new Error('Not implemented') })
  .get(
    '/:format/Teams/:season',
    sValidator('param', type({ format: 'string', season: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/Timeframes/:type',
    sValidator('param', type({ format: 'string', type: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/:format/UpcomingSeason', sValidator('param', type({ format: 'string' })), (c) => { throw new Error('Not implemented') })
  .get('/:format/UpcomingWeek', sValidator('param', type({ format: 'string' })), (c) => { throw new Error('Not implemented') })
