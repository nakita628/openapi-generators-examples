import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const formatHandler = new Hono()
  .get(
    '/:format/DfsSlateOwnershipProjectionsBySlateID/:slateId',
    sValidator('param', type({ format: "'XML' | 'JSON'", slateId: 'string' })),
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
    '/:format/FantasyDefenseProjectionsByGame/:season/:week',
    sValidator('param', type({ format: "'XML' | 'JSON'", season: 'string', week: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/FantasyDefenseProjectionsBySeason/:season',
    sValidator('param', type({ format: "'XML' | 'JSON'", season: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/IdpPlayerGameProjectionStatsByPlayerID/:season/:week/:playerid',
    sValidator(
      'param',
      type({ format: "'XML' | 'JSON'", season: 'string', week: 'string', playerid: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/IdpPlayerGameProjectionStatsByTeam/:season/:week/:team',
    sValidator(
      'param',
      type({ format: "'XML' | 'JSON'", season: 'string', week: 'string', team: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/IdpPlayerGameProjectionStatsByWeek/:season/:week',
    sValidator('param', type({ format: "'XML' | 'JSON'", season: 'string', week: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/InjuredPlayers',
    sValidator('param', type({ format: "'XML' | 'JSON'" })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/PlayerGameProjectionStatsByPlayerID/:season/:week/:playerid',
    sValidator(
      'param',
      type({ format: "'XML' | 'JSON'", season: 'string', week: 'string', playerid: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/PlayerGameProjectionStatsByTeam/:season/:week/:team',
    sValidator(
      'param',
      type({ format: "'XML' | 'JSON'", season: 'string', week: 'string', team: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/PlayerGameProjectionStatsByWeek/:season/:week',
    sValidator('param', type({ format: "'XML' | 'JSON'", season: 'string', week: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/PlayerSeasonProjectionStats/:season',
    sValidator('param', type({ format: "'XML' | 'JSON'", season: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/PlayerSeasonProjectionStatsByPlayerID/:season/:playerid',
    sValidator('param', type({ format: "'XML' | 'JSON'", season: 'string', playerid: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/PlayerSeasonProjectionStatsByTeam/:season/:team',
    sValidator('param', type({ format: "'XML' | 'JSON'", season: 'string', team: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/UpcomingDfsSlateOwnershipProjections',
    sValidator('param', type({ format: "'XML' | 'JSON'" })),
    (c) => { throw new Error('Not implemented') },
  )
