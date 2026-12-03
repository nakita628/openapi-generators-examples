import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const formatHandler = new Hono()
  .get('/:format/CurrentSeason', sValidator('param', type({ format: "'XML' | 'JSON'" })), (c) => { throw new Error('Not implemented') })
  .get(
    '/:format/DfsSlatesByTournament/:tournamentid',
    sValidator('param', type({ format: "'XML' | 'JSON'", tournamentid: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/:format/Injuries', sValidator('param', type({ format: "'XML' | 'JSON'" })), (c) => { throw new Error('Not implemented') })
  .get(
    '/:format/InjuriesByHistorical',
    sValidator('param', type({ format: "'XML' | 'JSON'" })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/Leaderboard/:tournamentid',
    sValidator('param', type({ format: "'XML' | 'JSON'", tournamentid: 'string' })),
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
  .get(
    '/:format/PlayerSeasonStats/:season',
    sValidator('param', type({ format: "'XML' | 'JSON'", season: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/PlayerTournamentProjectionStats/:tournamentid',
    sValidator('param', type({ format: "'XML' | 'JSON'", tournamentid: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/PlayerTournamentStatsByPlayer/:tournamentid/:playerid',
    sValidator(
      'param',
      type({ format: "'XML' | 'JSON'", tournamentid: 'string', playerid: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/:format/Players', sValidator('param', type({ format: "'XML' | 'JSON'" })), (c) => { throw new Error('Not implemented') })
  .get('/:format/Tournaments', sValidator('param', type({ format: "'XML' | 'JSON'" })), (c) => { throw new Error('Not implemented') })
  .get(
    '/:format/Tournaments/:season',
    sValidator('param', type({ format: "'XML' | 'JSON'", season: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
