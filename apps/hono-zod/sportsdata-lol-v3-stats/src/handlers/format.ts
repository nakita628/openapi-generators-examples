import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const formatHandler = new Hono()
  .get(
    '/:format/ActiveMemberships',
    sValidator('param', z.object({ format: z.enum(['xml', 'json']).default('xml') })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/Areas',
    sValidator('param', z.object({ format: z.enum(['xml', 'json']).default('xml') })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/BoxScore/:gameid',
    sValidator(
      'param',
      z.object({ format: z.enum(['xml', 'json']).default('xml'), gameid: z.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/BoxScores/:date',
    sValidator(
      'param',
      z.object({ format: z.enum(['xml', 'json']).default('xml'), date: z.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/Champions',
    sValidator('param', z.object({ format: z.enum(['xml', 'json']).default('xml') })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/CompetitionDetails/:competitionid',
    sValidator(
      'param',
      z.object({ format: z.enum(['xml', 'json']).default('xml'), competitionid: z.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/Competitions',
    sValidator('param', z.object({ format: z.enum(['xml', 'json']).default('xml') })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/GamesByDate/:date',
    sValidator(
      'param',
      z.object({ format: z.enum(['xml', 'json']).default('xml'), date: z.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/HistoricalMemberships',
    sValidator('param', z.object({ format: z.enum(['xml', 'json']).default('xml') })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/HistoricalMembershipsByTeam/:teamid',
    sValidator(
      'param',
      z.object({ format: z.enum(['xml', 'json']).default('xml'), teamid: z.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/Items',
    sValidator('param', z.object({ format: z.enum(['xml', 'json']).default('xml') })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/MembershipsByTeam/:teamid',
    sValidator(
      'param',
      z.object({ format: z.enum(['xml', 'json']).default('xml'), teamid: z.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/Player/:playerid',
    sValidator(
      'param',
      z.object({ format: z.enum(['xml', 'json']).default('xml'), playerid: z.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/Players',
    sValidator('param', z.object({ format: z.enum(['xml', 'json']).default('xml') })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/PlayersByTeam/:teamid',
    sValidator(
      'param',
      z.object({ format: z.enum(['xml', 'json']).default('xml'), teamid: z.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/Schedule/:roundid',
    sValidator(
      'param',
      z.object({ format: z.enum(['xml', 'json']).default('xml'), roundid: z.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/SeasonTeams/:seasonid',
    sValidator(
      'param',
      z.object({ format: z.enum(['xml', 'json']).default('xml'), seasonid: z.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/Spells',
    sValidator('param', z.object({ format: z.enum(['xml', 'json']).default('xml') })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/Standings/:roundid',
    sValidator(
      'param',
      z.object({ format: z.enum(['xml', 'json']).default('xml'), roundid: z.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/Teams',
    sValidator('param', z.object({ format: z.enum(['xml', 'json']).default('xml') })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/Venues',
    sValidator('param', z.object({ format: z.enum(['xml', 'json']).default('xml') })),
    (c) => { throw new Error('Not implemented') },
  )
