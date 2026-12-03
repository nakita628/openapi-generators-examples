import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const formatHandler = new Hono()
  .get(
    '/:format/ActiveBoxScores',
    sValidator('param', v.object({ format: v.optional(v.picklist(['XML', 'JSON']), 'XML') })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/:format/AllTeams', sValidator('param', v.object({ format: v.string() })), (c) => { throw new Error('Not implemented') })
  .get(
    '/:format/AreAnyGamesInProgress',
    sValidator('param', v.object({ format: v.optional(v.picklist(['XML', 'JSON']), 'XML') })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/BoxScore/:season/:week/:hometeam',
    sValidator(
      'param',
      v.object({
        format: v.optional(v.picklist(['XML', 'JSON']), 'XML'),
        season: v.string(),
        week: v.string(),
        hometeam: v.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/BoxScoreByScoreIDV3/:scoreid',
    sValidator(
      'param',
      v.object({ format: v.optional(v.picklist(['XML', 'JSON']), 'XML'), scoreid: v.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/BoxScoreV3/:season/:week/:hometeam',
    sValidator(
      'param',
      v.object({
        format: v.optional(v.picklist(['XML', 'JSON']), 'XML'),
        season: v.string(),
        week: v.string(),
        hometeam: v.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/BoxScores/:season/:week',
    sValidator(
      'param',
      v.object({
        format: v.optional(v.picklist(['XML', 'JSON']), 'XML'),
        season: v.string(),
        week: v.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/BoxScoresDelta/:season/:week/:minutes',
    sValidator(
      'param',
      v.object({
        format: v.optional(v.picklist(['XML', 'JSON']), 'XML'),
        season: v.string(),
        week: v.string(),
        minutes: v.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/BoxScoresDeltaV3/:season/:week/:playerstoinclude/:minutes',
    sValidator(
      'param',
      v.object({
        format: v.optional(v.picklist(['XML', 'JSON']), 'XML'),
        season: v.string(),
        week: v.string(),
        playerstoinclude: v.optional(v.picklist(['all', 'fantasy', 'idp']), 'all'),
        minutes: v.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/Byes/:season',
    sValidator('param', v.object({ format: v.string(), season: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/:format/CurrentSeason', sValidator('param', v.object({ format: v.string() })), (c) => { throw new Error('Not implemented') })
  .get('/:format/CurrentWeek', sValidator('param', v.object({ format: v.string() })), (c) => { throw new Error('Not implemented') })
  .get(
    '/:format/DailyFantasyPlayers/:date',
    sValidator(
      'param',
      v.object({ format: v.optional(v.picklist(['XML', 'JSON']), 'XML'), date: v.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/DailyFantasyPoints/:date',
    sValidator(
      'param',
      v.object({ format: v.optional(v.picklist(['XML', 'JSON']), 'XML'), date: v.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/DfsSlatesByDate/:date',
    sValidator(
      'param',
      v.object({ format: v.optional(v.picklist(['XML', 'JSON']), 'XML'), date: v.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/DfsSlatesByWeek/:season/:week',
    sValidator(
      'param',
      v.object({
        format: v.optional(v.picklist(['XML', 'JSON']), 'XML'),
        season: v.string(),
        week: v.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/FantasyDefenseByGame/:season/:week',
    sValidator(
      'param',
      v.object({
        format: v.optional(v.picklist(['XML', 'JSON']), 'XML'),
        season: v.string(),
        week: v.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/FantasyDefenseByGameByTeam/:season/:week/:team',
    sValidator(
      'param',
      v.object({
        format: v.optional(v.picklist(['XML', 'JSON']), 'XML'),
        season: v.string(),
        week: v.string(),
        team: v.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/FantasyDefenseBySeason/:season',
    sValidator(
      'param',
      v.object({ format: v.optional(v.picklist(['XML', 'JSON']), 'XML'), season: v.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/FantasyDefenseBySeasonByTeam/:season/:team',
    sValidator(
      'param',
      v.object({
        format: v.optional(v.picklist(['XML', 'JSON']), 'XML'),
        season: v.string(),
        team: v.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/FantasyPlayers',
    sValidator('param', v.object({ format: v.optional(v.picklist(['XML', 'JSON']), 'XML') })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/FantasyPlayersIDP',
    sValidator('param', v.object({ format: v.optional(v.picklist(['XML', 'JSON']), 'XML') })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/FinalBoxScores',
    sValidator('param', v.object({ format: v.optional(v.picklist(['XML', 'JSON']), 'XML') })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/FreeAgents',
    sValidator('param', v.object({ format: v.optional(v.picklist(['XML', 'JSON']), 'XML') })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/GameLeagueLeaders/:season/:week/:position/:column',
    sValidator(
      'param',
      v.object({
        format: v.optional(v.picklist(['XML', 'JSON']), 'XML'),
        season: v.string(),
        week: v.string(),
        position: v.optional(
          v.picklist(['ALL', 'OFFENSE', 'QB', 'RB', 'WR', 'TE', 'DEFENSE', 'DL', 'LB', 'DB', 'K']),
          'ALL',
        ),
        column: v.picklist([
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
      v.object({ format: v.optional(v.picklist(['XML', 'JSON']), 'XML'), season: v.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/GameStatsByWeek/:season/:week',
    sValidator(
      'param',
      v.object({
        format: v.optional(v.picklist(['XML', 'JSON']), 'XML'),
        season: v.string(),
        week: v.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/Injuries/:season/:week',
    sValidator(
      'param',
      v.object({
        format: v.optional(v.picklist(['XML', 'JSON']), 'XML'),
        season: v.string(),
        week: v.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/Injuries/:season/:week/:team',
    sValidator(
      'param',
      v.object({
        format: v.optional(v.picklist(['XML', 'JSON']), 'XML'),
        season: v.string(),
        week: v.string(),
        team: v.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/LastCompletedSeason',
    sValidator('param', v.object({ format: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/LastCompletedWeek',
    sValidator('param', v.object({ format: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/LiveBoxScores',
    sValidator('param', v.object({ format: v.optional(v.picklist(['XML', 'JSON']), 'XML') })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/:format/News', sValidator('param', v.object({ format: v.string() })), (c) => { throw new Error('Not implemented') })
  .get(
    '/:format/NewsByDate/:date',
    sValidator('param', v.object({ format: v.string(), date: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/NewsByPlayerID/:playerid',
    sValidator('param', v.object({ format: v.string(), playerid: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/NewsByTeam/:team',
    sValidator('param', v.object({ format: v.string(), team: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/Player/:playerid',
    sValidator(
      'param',
      v.object({ format: v.optional(v.picklist(['XML', 'JSON']), 'XML'), playerid: v.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/PlayerGameRedZoneInsideFiveStats/:season/:week',
    sValidator(
      'param',
      v.object({
        format: v.optional(v.picklist(['XML', 'JSON']), 'XML'),
        season: v.string(),
        week: v.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/PlayerGameRedZoneInsideTenStats/:season/:week',
    sValidator(
      'param',
      v.object({
        format: v.optional(v.picklist(['XML', 'JSON']), 'XML'),
        season: v.string(),
        week: v.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/PlayerGameRedZoneStats/:season/:week',
    sValidator(
      'param',
      v.object({
        format: v.optional(v.picklist(['XML', 'JSON']), 'XML'),
        season: v.string(),
        week: v.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/PlayerGameStatsByPlayerID/:season/:week/:playerid',
    sValidator(
      'param',
      v.object({
        format: v.optional(v.picklist(['XML', 'JSON']), 'XML'),
        season: v.string(),
        week: v.string(),
        playerid: v.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/PlayerGameStatsBySeason/:season/:playerid/:numberofgames',
    sValidator(
      'param',
      v.object({
        format: v.picklist(['JSON', 'XML']),
        season: v.string(),
        playerid: v.string(),
        numberofgames: v.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/PlayerGameStatsByTeam/:season/:week/:team',
    sValidator(
      'param',
      v.object({
        format: v.optional(v.picklist(['XML', 'JSON']), 'XML'),
        season: v.string(),
        week: v.string(),
        team: v.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/PlayerGameStatsByWeek/:season/:week',
    sValidator(
      'param',
      v.object({
        format: v.optional(v.picklist(['XML', 'JSON']), 'XML'),
        season: v.string(),
        week: v.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/PlayerGameStatsByWeekDelta/:season/:week/:minutes',
    sValidator(
      'param',
      v.object({
        format: v.optional(v.picklist(['XML', 'JSON']), 'XML'),
        season: v.string(),
        week: v.string(),
        minutes: v.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/PlayerGameStatsDelta/:minutes',
    sValidator(
      'param',
      v.object({ format: v.optional(v.picklist(['XML', 'JSON']), 'XML'), minutes: v.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/PlayerOwnership/:season/:week',
    sValidator(
      'param',
      v.object({
        format: v.optional(v.picklist(['XML', 'JSON']), 'XML'),
        season: v.string(),
        week: v.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/PlayerSeasonRedZoneInsideFiveStats/:season',
    sValidator(
      'param',
      v.object({ format: v.optional(v.picklist(['XML', 'JSON']), 'XML'), season: v.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/PlayerSeasonRedZoneInsideTenStats/:season',
    sValidator(
      'param',
      v.object({ format: v.optional(v.picklist(['XML', 'JSON']), 'XML'), season: v.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/PlayerSeasonRedZoneStats/:season',
    sValidator(
      'param',
      v.object({ format: v.optional(v.picklist(['XML', 'JSON']), 'XML'), season: v.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/PlayerSeasonStats/:season',
    sValidator(
      'param',
      v.object({ format: v.optional(v.picklist(['XML', 'JSON']), 'XML'), season: v.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/PlayerSeasonStatsByPlayerID/:season/:playerid',
    sValidator(
      'param',
      v.object({
        format: v.optional(v.picklist(['XML', 'JSON']), 'XML'),
        season: v.string(),
        playerid: v.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/PlayerSeasonStatsByTeam/:season/:team',
    sValidator(
      'param',
      v.object({
        format: v.optional(v.picklist(['XML', 'JSON']), 'XML'),
        season: v.string(),
        team: v.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/PlayerSeasonThirdDownStats/:season',
    sValidator(
      'param',
      v.object({ format: v.optional(v.picklist(['XML', 'JSON']), 'XML'), season: v.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/Players',
    sValidator('param', v.object({ format: v.optional(v.picklist(['XML', 'JSON']), 'XML') })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/Players/:team',
    sValidator(
      'param',
      v.object({ format: v.optional(v.picklist(['XML', 'JSON']), 'XML'), team: v.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/ProBowlers/:season',
    sValidator(
      'param',
      v.object({ format: v.optional(v.picklist(['XML', 'JSON']), 'XML'), season: v.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/RecentlyUpdatedBoxScores/:minutes',
    sValidator(
      'param',
      v.object({ format: v.optional(v.picklist(['XML', 'JSON']), 'XML'), minutes: v.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/Rookies/:season',
    sValidator('param', v.object({ format: v.string(), season: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/Schedules/:season',
    sValidator('param', v.object({ format: v.string(), season: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/Scores/:season',
    sValidator('param', v.object({ format: v.string(), season: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/ScoresByDate/:date',
    sValidator('param', v.object({ format: v.string(), date: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/ScoresByWeek/:season/:week',
    sValidator('param', v.object({ format: v.string(), season: v.string(), week: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/SeasonLeagueLeaders/:season/:position/:column',
    sValidator(
      'param',
      v.object({
        format: v.optional(v.picklist(['XML', 'JSON']), 'XML'),
        season: v.string(),
        position: v.optional(
          v.picklist(['ALL', 'OFFENSE', 'QB', 'RB', 'WR', 'TE', 'DEFENSE', 'DL', 'LB', 'DB', 'K']),
          'ALL',
        ),
        column: v.picklist([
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
      v.object({
        format: v.optional(v.picklist(['XML', 'JSON']), 'XML'),
        numberofplays: v.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/SimulatedScores/:numberofplays',
    sValidator(
      'param',
      v.object({
        format: v.optional(v.picklist(['XML', 'JSON']), 'XML'),
        numberofplays: v.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/:format/Stadiums', sValidator('param', v.object({ format: v.string() })), (c) => { throw new Error('Not implemented') })
  .get(
    '/:format/Standings/:season',
    sValidator('param', v.object({ format: v.string(), season: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/TeamGameStats/:season/:week',
    sValidator(
      'param',
      v.object({
        format: v.optional(v.picklist(['XML', 'JSON']), 'XML'),
        season: v.string(),
        week: v.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/TeamGameStatsBySeason/:season/:teamid/:numberofgames',
    sValidator(
      'param',
      v.object({
        format: v.picklist(['JSON', 'XML']),
        season: v.string(),
        teamid: v.string(),
        numberofgames: v.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/TeamSeasonStats/:season',
    sValidator(
      'param',
      v.object({ format: v.optional(v.picklist(['XML', 'JSON']), 'XML'), season: v.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/:format/Teams', sValidator('param', v.object({ format: v.string() })), (c) => { throw new Error('Not implemented') })
  .get(
    '/:format/Teams/:season',
    sValidator('param', v.object({ format: v.string(), season: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/Timeframes/:type',
    sValidator('param', v.object({ format: v.string(), type: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/:format/UpcomingSeason', sValidator('param', v.object({ format: v.string() })), (c) => { throw new Error('Not implemented') })
  .get('/:format/UpcomingWeek', sValidator('param', v.object({ format: v.string() })), (c) => { throw new Error('Not implemented') })
