import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const formatHandler = new Hono()
  .get(
    '/:format/ActiveMemberships',
    sValidator('param', type({ format: "'xml' | 'json'" })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/:format/Areas', sValidator('param', type({ format: "'xml' | 'json'" })), (c) => { throw new Error('Not implemented') })
  .get(
    '/:format/BoxScore/:gameid',
    sValidator('param', type({ format: "'xml' | 'json'", gameid: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/BoxScores/:date',
    sValidator('param', type({ format: "'xml' | 'json'", date: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/:format/Champions', sValidator('param', type({ format: "'xml' | 'json'" })), (c) => { throw new Error('Not implemented') })
  .get(
    '/:format/CompetitionDetails/:competitionid',
    sValidator('param', type({ format: "'xml' | 'json'", competitionid: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/:format/Competitions', sValidator('param', type({ format: "'xml' | 'json'" })), (c) => { throw new Error('Not implemented') })
  .get(
    '/:format/GamesByDate/:date',
    sValidator('param', type({ format: "'xml' | 'json'", date: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/HistoricalMemberships',
    sValidator('param', type({ format: "'xml' | 'json'" })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/HistoricalMembershipsByTeam/:teamid',
    sValidator('param', type({ format: "'xml' | 'json'", teamid: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/:format/Items', sValidator('param', type({ format: "'xml' | 'json'" })), (c) => { throw new Error('Not implemented') })
  .get(
    '/:format/MembershipsByTeam/:teamid',
    sValidator('param', type({ format: "'xml' | 'json'", teamid: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/Player/:playerid',
    sValidator('param', type({ format: "'xml' | 'json'", playerid: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/:format/Players', sValidator('param', type({ format: "'xml' | 'json'" })), (c) => { throw new Error('Not implemented') })
  .get(
    '/:format/PlayersByTeam/:teamid',
    sValidator('param', type({ format: "'xml' | 'json'", teamid: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/Schedule/:roundid',
    sValidator('param', type({ format: "'xml' | 'json'", roundid: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/SeasonTeams/:seasonid',
    sValidator('param', type({ format: "'xml' | 'json'", seasonid: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/:format/Spells', sValidator('param', type({ format: "'xml' | 'json'" })), (c) => { throw new Error('Not implemented') })
  .get(
    '/:format/Standings/:roundid',
    sValidator('param', type({ format: "'xml' | 'json'", roundid: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/:format/Teams', sValidator('param', type({ format: "'xml' | 'json'" })), (c) => { throw new Error('Not implemented') })
  .get('/:format/Venues', sValidator('param', type({ format: "'xml' | 'json'" })), (c) => { throw new Error('Not implemented') })
