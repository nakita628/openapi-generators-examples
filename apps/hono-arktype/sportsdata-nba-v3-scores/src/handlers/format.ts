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
  .get('/:format/CurrentSeason', sValidator('param', type({ format: "'XML' | 'JSON'" })), (c) => { throw new Error('Not implemented') })
  .get('/:format/DepthCharts', sValidator('param', type({ format: "'XML' | 'JSON'" })), (c) => { throw new Error('Not implemented') })
  .get('/:format/FreeAgents', sValidator('param', type({ format: "'XML' | 'JSON'" })), (c) => { throw new Error('Not implemented') })
  .get(
    '/:format/Games/:season',
    sValidator('param', type({ format: "'XML' | 'JSON'", season: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/GamesByDate/:date',
    sValidator('param', type({ format: "'XML' | 'JSON'", date: 'string' })),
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
  .get('/:format/Stadiums', sValidator('param', type({ format: "'xml' | 'json'" })), (c) => { throw new Error('Not implemented') })
  .get(
    '/:format/Standings/:season',
    sValidator('param', type({ format: "'XML' | 'JSON'", season: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/TeamGameStatsByDate/:date',
    sValidator('param', type({ format: "'XML' | 'JSON'", date: 'string' })),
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
  .get('/:format/teams', sValidator('param', type({ format: "'XML' | 'JSON'" })), (c) => { throw new Error('Not implemented') })
