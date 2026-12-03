import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const formatHandler = new Hono()
  .get(
    '/:format/CurrentSeason',
    sValidator('param', z.object({ format: z.enum(['XML', 'JSON']).default('XML') })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/DfsSlatesByTournament/:tournamentid',
    sValidator(
      'param',
      z.object({ format: z.enum(['XML', 'JSON']).default('XML'), tournamentid: z.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/Injuries',
    sValidator('param', z.object({ format: z.enum(['XML', 'JSON']).default('XML') })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/InjuriesByHistorical',
    sValidator('param', z.object({ format: z.enum(['XML', 'JSON']).default('XML') })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/Leaderboard/:tournamentid',
    sValidator(
      'param',
      z.object({ format: z.enum(['XML', 'JSON']).default('XML'), tournamentid: z.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/News',
    sValidator('param', z.object({ format: z.enum(['XML', 'JSON']).default('XML') })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/NewsByDate/:date',
    sValidator(
      'param',
      z.object({ format: z.enum(['XML', 'JSON']).default('XML'), date: z.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/NewsByPlayerID/:playerid',
    sValidator(
      'param',
      z.object({ format: z.enum(['XML', 'JSON']).default('XML'), playerid: z.string() }),
    ),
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
    '/:format/PlayerSeasonStats/:season',
    sValidator(
      'param',
      z.object({ format: z.enum(['XML', 'JSON']).default('XML'), season: z.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/PlayerTournamentProjectionStats/:tournamentid',
    sValidator(
      'param',
      z.object({ format: z.enum(['XML', 'JSON']).default('XML'), tournamentid: z.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/PlayerTournamentStatsByPlayer/:tournamentid/:playerid',
    sValidator(
      'param',
      z.object({
        format: z.enum(['XML', 'JSON']).default('XML'),
        tournamentid: z.string(),
        playerid: z.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/Players',
    sValidator('param', z.object({ format: z.enum(['XML', 'JSON']).default('XML') })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/Tournaments',
    sValidator('param', z.object({ format: z.enum(['XML', 'JSON']).default('XML') })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/Tournaments/:season',
    sValidator(
      'param',
      z.object({ format: z.enum(['XML', 'JSON']).default('XML'), season: z.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
