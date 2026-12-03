import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const formatHandler = new Hono()
  .get(
    '/:format/ActiveBoxScores',
    sValidator('param', z.object({ format: z.enum(['XML', 'JSON']).default('XML') })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/:format/AllTeams', sValidator('param', z.object({ format: z.string() })), (c) => { throw new Error('Not implemented') })
  .get(
    '/:format/AreAnyGamesInProgress',
    sValidator('param', z.object({ format: z.enum(['XML', 'JSON']).default('XML') })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/BoxScore/:season/:week/:hometeam',
    sValidator(
      'param',
      z.object({
        format: z.enum(['XML', 'JSON']).default('XML'),
        season: z.string(),
        week: z.string(),
        hometeam: z.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/BoxScoreByScoreIDV3/:scoreid',
    sValidator(
      'param',
      z.object({ format: z.enum(['XML', 'JSON']).default('XML'), scoreid: z.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/BoxScoreV3/:season/:week/:hometeam',
    sValidator(
      'param',
      z.object({
        format: z.enum(['XML', 'JSON']).default('XML'),
        season: z.string(),
        week: z.string(),
        hometeam: z.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/BoxScores/:season/:week',
    sValidator(
      'param',
      z.object({
        format: z.enum(['XML', 'JSON']).default('XML'),
        season: z.string(),
        week: z.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/BoxScoresDelta/:season/:week/:minutes',
    sValidator(
      'param',
      z.object({
        format: z.enum(['XML', 'JSON']).default('XML'),
        season: z.string(),
        week: z.string(),
        minutes: z.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/BoxScoresDeltaV3/:season/:week/:playerstoinclude/:minutes',
    sValidator(
      'param',
      z.object({
        format: z.enum(['XML', 'JSON']).default('XML'),
        season: z.string(),
        week: z.string(),
        playerstoinclude: z.enum(['all', 'fantasy', 'idp']).default('all'),
        minutes: z.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/Byes/:season',
    sValidator('param', z.object({ format: z.string(), season: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/:format/CurrentSeason', sValidator('param', z.object({ format: z.string() })), (c) => { throw new Error('Not implemented') })
  .get('/:format/CurrentWeek', sValidator('param', z.object({ format: z.string() })), (c) => { throw new Error('Not implemented') })
  .get(
    '/:format/DailyFantasyPlayers/:date',
    sValidator(
      'param',
      z.object({ format: z.enum(['XML', 'JSON']).default('XML'), date: z.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/DailyFantasyPoints/:date',
    sValidator(
      'param',
      z.object({ format: z.enum(['XML', 'JSON']).default('XML'), date: z.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/DfsSlatesByDate/:date',
    sValidator(
      'param',
      z.object({ format: z.enum(['XML', 'JSON']).default('XML'), date: z.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/DfsSlatesByWeek/:season/:week',
    sValidator(
      'param',
      z.object({
        format: z.enum(['XML', 'JSON']).default('XML'),
        season: z.string(),
        week: z.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/FantasyDefenseByGame/:season/:week',
    sValidator(
      'param',
      z.object({
        format: z.enum(['XML', 'JSON']).default('XML'),
        season: z.string(),
        week: z.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/FantasyDefenseByGameByTeam/:season/:week/:team',
    sValidator(
      'param',
      z.object({
        format: z.enum(['XML', 'JSON']).default('XML'),
        season: z.string(),
        week: z.string(),
        team: z.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/FantasyDefenseBySeason/:season',
    sValidator(
      'param',
      z.object({ format: z.enum(['XML', 'JSON']).default('XML'), season: z.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/FantasyDefenseBySeasonByTeam/:season/:team',
    sValidator(
      'param',
      z.object({
        format: z.enum(['XML', 'JSON']).default('XML'),
        season: z.string(),
        team: z.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/FantasyPlayers',
    sValidator('param', z.object({ format: z.enum(['XML', 'JSON']).default('XML') })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/FantasyPlayersIDP',
    sValidator('param', z.object({ format: z.enum(['XML', 'JSON']).default('XML') })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/FinalBoxScores',
    sValidator('param', z.object({ format: z.enum(['XML', 'JSON']).default('XML') })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/FreeAgents',
    sValidator('param', z.object({ format: z.enum(['XML', 'JSON']).default('XML') })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/GameLeagueLeaders/:season/:week/:position/:column',
    sValidator(
      'param',
      z.object({
        format: z.enum(['XML', 'JSON']).default('XML'),
        season: z.string(),
        week: z.string(),
        position: z
          .enum(['ALL', 'OFFENSE', 'QB', 'RB', 'WR', 'TE', 'DEFENSE', 'DL', 'LB', 'DB', 'K'])
          .default('ALL'),
        column: z.enum([
          'FantasyPoints',
          'PassingYards',
          'RushingYards',
          'Receptions',
          'Sacks',
          'Interceptions',
          'Touchdowns',
        ]),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/GameStats/:season',
    sValidator(
      'param',
      z.object({ format: z.enum(['XML', 'JSON']).default('XML'), season: z.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/GameStatsByWeek/:season/:week',
    sValidator(
      'param',
      z.object({
        format: z.enum(['XML', 'JSON']).default('XML'),
        season: z.string(),
        week: z.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/Injuries/:season/:week',
    sValidator(
      'param',
      z.object({
        format: z.enum(['XML', 'JSON']).default('XML'),
        season: z.string(),
        week: z.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/Injuries/:season/:week/:team',
    sValidator(
      'param',
      z.object({
        format: z.enum(['XML', 'JSON']).default('XML'),
        season: z.string(),
        week: z.string(),
        team: z.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/LastCompletedSeason',
    sValidator('param', z.object({ format: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/LastCompletedWeek',
    sValidator('param', z.object({ format: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/LiveBoxScores',
    sValidator('param', z.object({ format: z.enum(['XML', 'JSON']).default('XML') })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/:format/News', sValidator('param', z.object({ format: z.string() })), (c) => { throw new Error('Not implemented') })
  .get(
    '/:format/NewsByDate/:date',
    sValidator('param', z.object({ format: z.string(), date: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/NewsByPlayerID/:playerid',
    sValidator('param', z.object({ format: z.string(), playerid: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/NewsByTeam/:team',
    sValidator('param', z.object({ format: z.string(), team: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/Player/:playerid',
    sValidator(
      'param',
      z.object({ format: z.enum(['XML', 'JSON']).default('XML'), playerid: z.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/PlayerGameRedZoneInsideFiveStats/:season/:week',
    sValidator(
      'param',
      z.object({
        format: z.enum(['XML', 'JSON']).default('XML'),
        season: z.string(),
        week: z.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/PlayerGameRedZoneInsideTenStats/:season/:week',
    sValidator(
      'param',
      z.object({
        format: z.enum(['XML', 'JSON']).default('XML'),
        season: z.string(),
        week: z.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/PlayerGameRedZoneStats/:season/:week',
    sValidator(
      'param',
      z.object({
        format: z.enum(['XML', 'JSON']).default('XML'),
        season: z.string(),
        week: z.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/PlayerGameStatsByPlayerID/:season/:week/:playerid',
    sValidator(
      'param',
      z.object({
        format: z.enum(['XML', 'JSON']).default('XML'),
        season: z.string(),
        week: z.string(),
        playerid: z.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/PlayerGameStatsBySeason/:season/:playerid/:numberofgames',
    sValidator(
      'param',
      z.object({
        format: z.enum(['JSON', 'XML']),
        season: z.string(),
        playerid: z.string(),
        numberofgames: z.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/PlayerGameStatsByTeam/:season/:week/:team',
    sValidator(
      'param',
      z.object({
        format: z.enum(['XML', 'JSON']).default('XML'),
        season: z.string(),
        week: z.string(),
        team: z.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/PlayerGameStatsByWeek/:season/:week',
    sValidator(
      'param',
      z.object({
        format: z.enum(['XML', 'JSON']).default('XML'),
        season: z.string(),
        week: z.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/PlayerGameStatsByWeekDelta/:season/:week/:minutes',
    sValidator(
      'param',
      z.object({
        format: z.enum(['XML', 'JSON']).default('XML'),
        season: z.string(),
        week: z.string(),
        minutes: z.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/PlayerGameStatsDelta/:minutes',
    sValidator(
      'param',
      z.object({ format: z.enum(['XML', 'JSON']).default('XML'), minutes: z.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/PlayerOwnership/:season/:week',
    sValidator(
      'param',
      z.object({
        format: z.enum(['XML', 'JSON']).default('XML'),
        season: z.string(),
        week: z.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/PlayerSeasonRedZoneInsideFiveStats/:season',
    sValidator(
      'param',
      z.object({ format: z.enum(['XML', 'JSON']).default('XML'), season: z.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/PlayerSeasonRedZoneInsideTenStats/:season',
    sValidator(
      'param',
      z.object({ format: z.enum(['XML', 'JSON']).default('XML'), season: z.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/PlayerSeasonRedZoneStats/:season',
    sValidator(
      'param',
      z.object({ format: z.enum(['XML', 'JSON']).default('XML'), season: z.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/PlayerSeasonStats/:season',
    sValidator(
      'param',
      z.object({ format: z.enum(['XML', 'JSON']).default('XML'), season: z.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/PlayerSeasonStatsByPlayerID/:season/:playerid',
    sValidator(
      'param',
      z.object({
        format: z.enum(['XML', 'JSON']).default('XML'),
        season: z.string(),
        playerid: z.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/PlayerSeasonStatsByTeam/:season/:team',
    sValidator(
      'param',
      z.object({
        format: z.enum(['XML', 'JSON']).default('XML'),
        season: z.string(),
        team: z.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/PlayerSeasonThirdDownStats/:season',
    sValidator(
      'param',
      z.object({ format: z.enum(['XML', 'JSON']).default('XML'), season: z.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/Players',
    sValidator('param', z.object({ format: z.enum(['XML', 'JSON']).default('XML') })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/Players/:team',
    sValidator(
      'param',
      z.object({ format: z.enum(['XML', 'JSON']).default('XML'), team: z.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/ProBowlers/:season',
    sValidator(
      'param',
      z.object({ format: z.enum(['XML', 'JSON']).default('XML'), season: z.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/RecentlyUpdatedBoxScores/:minutes',
    sValidator(
      'param',
      z.object({ format: z.enum(['XML', 'JSON']).default('XML'), minutes: z.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/Rookies/:season',
    sValidator('param', z.object({ format: z.string(), season: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/Schedules/:season',
    sValidator('param', z.object({ format: z.string(), season: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/Scores/:season',
    sValidator('param', z.object({ format: z.string(), season: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/ScoresByDate/:date',
    sValidator('param', z.object({ format: z.string(), date: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/ScoresByWeek/:season/:week',
    sValidator('param', z.object({ format: z.string(), season: z.string(), week: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/SeasonLeagueLeaders/:season/:position/:column',
    sValidator(
      'param',
      z.object({
        format: z.enum(['XML', 'JSON']).default('XML'),
        season: z.string(),
        position: z
          .enum(['ALL', 'OFFENSE', 'QB', 'RB', 'WR', 'TE', 'DEFENSE', 'DL', 'LB', 'DB', 'K'])
          .default('ALL'),
        column: z.enum([
          'FantasyPoints',
          'PassingYards',
          'RushingYards',
          'Receptions',
          'Sacks',
          'Interceptions',
          'Touchdowns',
        ]),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/SimulatedBoxScoresV3/:numberofplays',
    sValidator(
      'param',
      z.object({ format: z.enum(['XML', 'JSON']).default('XML'), numberofplays: z.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/SimulatedScores/:numberofplays',
    sValidator(
      'param',
      z.object({ format: z.enum(['XML', 'JSON']).default('XML'), numberofplays: z.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/:format/Stadiums', sValidator('param', z.object({ format: z.string() })), (c) => { throw new Error('Not implemented') })
  .get(
    '/:format/Standings/:season',
    sValidator('param', z.object({ format: z.string(), season: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/TeamGameStats/:season/:week',
    sValidator(
      'param',
      z.object({
        format: z.enum(['XML', 'JSON']).default('XML'),
        season: z.string(),
        week: z.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/TeamGameStatsBySeason/:season/:teamid/:numberofgames',
    sValidator(
      'param',
      z.object({
        format: z.enum(['JSON', 'XML']),
        season: z.string(),
        teamid: z.string(),
        numberofgames: z.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/TeamSeasonStats/:season',
    sValidator(
      'param',
      z.object({ format: z.enum(['XML', 'JSON']).default('XML'), season: z.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/:format/Teams', sValidator('param', z.object({ format: z.string() })), (c) => { throw new Error('Not implemented') })
  .get(
    '/:format/Teams/:season',
    sValidator('param', z.object({ format: z.string(), season: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/Timeframes/:type',
    sValidator('param', z.object({ format: z.string(), type: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/:format/UpcomingSeason', sValidator('param', z.object({ format: z.string() })), (c) => { throw new Error('Not implemented') })
  .get('/:format/UpcomingWeek', sValidator('param', z.object({ format: z.string() })), (c) => { throw new Error('Not implemented') })
