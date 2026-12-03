import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const formatHandler = new Hono()
  .get('/:format/AllTeams', sValidator('param', type({ format: "'XML' | 'JSON'" })), (c) => { throw new Error('Not implemented') })
  .get(
    '/:format/AreAnyGamesInProgress',
    sValidator('param', type({ format: "'XML' | 'JSON'" })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/Byes/:season',
    sValidator('param', type({ format: "'XML' | 'JSON'", season: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/:format/CurrentSeason', sValidator('param', type({ format: "'XML' | 'JSON'" })), (c) => { throw new Error('Not implemented') })
  .get('/:format/CurrentWeek', sValidator('param', type({ format: "'XML' | 'JSON'" })), (c) => { throw new Error('Not implemented') })
  .get('/:format/DepthCharts', sValidator('param', type({ format: "'XML' | 'JSON'" })), (c) => { throw new Error('Not implemented') })
  .get('/:format/FreeAgents', sValidator('param', type({ format: "'XML' | 'JSON'" })), (c) => { throw new Error('Not implemented') })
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
    '/:format/LastCompletedSeason',
    sValidator('param', type({ format: "'XML' | 'JSON'" })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/LastCompletedWeek',
    sValidator('param', type({ format: "'XML' | 'JSON'" })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/:format/News', sValidator('param', type({ format: "'XML' | 'JSON'" })), (c) => { throw new Error('Not implemented') })
  .get(
    '/:format/NewsByDate/:date',
    sValidator('param', type({ format: "'XML' | 'JSON'", date: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/NewsByPlayerID/:playerid',
    sValidator('param', type({ format: "'XML' | 'JSON'", playerid: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/NewsByTeam/:team',
    sValidator('param', type({ format: "'XML' | 'JSON'", team: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/Ping/:seconds',
    sValidator('param', type({ format: "'XML' | 'JSON'", seconds: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/Player/:playerid',
    sValidator('param', type({ format: "'XML' | 'JSON'", playerid: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/:format/Players', sValidator('param', type({ format: "'XML' | 'JSON'" })), (c) => { throw new Error('Not implemented') })
  .get(
    '/:format/Players/:team',
    sValidator('param', type({ format: "'XML' | 'JSON'", team: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/:format/Referees', sValidator('param', type({ format: "'XML' | 'JSON'" })), (c) => { throw new Error('Not implemented') })
  .get(
    '/:format/Rookies/:season',
    sValidator('param', type({ format: "'XML' | 'JSON'", season: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/Schedules/:season',
    sValidator('param', type({ format: "'XML' | 'JSON'", season: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/Scores/:season',
    sValidator('param', type({ format: "'XML' | 'JSON'", season: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/ScoresByDate/:date',
    sValidator('param', type({ format: "'XML' | 'JSON'", date: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/ScoresByWeek/:season/:week',
    sValidator('param', type({ format: "'XML' | 'JSON'", season: 'string', week: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/SimulatedScores/:numberofplays',
    sValidator('param', type({ format: "'XML' | 'JSON'", numberofplays: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/:format/Stadiums', sValidator('param', type({ format: "'XML' | 'JSON'" })), (c) => { throw new Error('Not implemented') })
  .get(
    '/:format/Standings/:season',
    sValidator('param', type({ format: "'XML' | 'JSON'", season: 'string' })),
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
        format: "'XML' | 'JSON'",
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
  .get('/:format/Teams', sValidator('param', type({ format: "'XML' | 'JSON'" })), (c) => { throw new Error('Not implemented') })
  .get(
    '/:format/Teams/:season',
    sValidator('param', type({ format: "'XML' | 'JSON'", season: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/Timeframes/:type',
    sValidator(
      'param',
      type({
        format: "'XML' | 'JSON'",
        type: "'current' | 'upcoming' | 'completed' | 'recent' | 'all'",
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/UpcomingSeason',
    sValidator('param', type({ format: "'XML' | 'JSON'" })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/:format/UpcomingWeek', sValidator('param', type({ format: "'XML' | 'JSON'" })), (c) => { throw new Error('Not implemented') })
