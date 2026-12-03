import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const formatHandler = new Hono()
  .get(
    '/:format/CurrentSeason',
    sValidator('param', v.object({ format: v.optional(v.picklist(['XML', 'JSON']), 'XML') })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/DfsSlatesByTournament/:tournamentid',
    sValidator(
      'param',
      v.object({
        format: v.optional(v.picklist(['XML', 'JSON']), 'XML'),
        tournamentid: v.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/Injuries',
    sValidator('param', v.object({ format: v.optional(v.picklist(['XML', 'JSON']), 'XML') })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/InjuriesByHistorical',
    sValidator('param', v.object({ format: v.optional(v.picklist(['XML', 'JSON']), 'XML') })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/Leaderboard/:tournamentid',
    sValidator(
      'param',
      v.object({
        format: v.optional(v.picklist(['XML', 'JSON']), 'XML'),
        tournamentid: v.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/News',
    sValidator('param', v.object({ format: v.optional(v.picklist(['XML', 'JSON']), 'XML') })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/NewsByDate/:date',
    sValidator(
      'param',
      v.object({ format: v.optional(v.picklist(['XML', 'JSON']), 'XML'), date: v.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/NewsByPlayerID/:playerid',
    sValidator(
      'param',
      v.object({ format: v.optional(v.picklist(['XML', 'JSON']), 'XML'), playerid: v.string() }),
    ),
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
    '/:format/PlayerSeasonStats/:season',
    sValidator(
      'param',
      v.object({ format: v.optional(v.picklist(['XML', 'JSON']), 'XML'), season: v.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/PlayerTournamentProjectionStats/:tournamentid',
    sValidator(
      'param',
      v.object({
        format: v.optional(v.picklist(['XML', 'JSON']), 'XML'),
        tournamentid: v.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/PlayerTournamentStatsByPlayer/:tournamentid/:playerid',
    sValidator(
      'param',
      v.object({
        format: v.optional(v.picklist(['XML', 'JSON']), 'XML'),
        tournamentid: v.string(),
        playerid: v.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/Players',
    sValidator('param', v.object({ format: v.optional(v.picklist(['XML', 'JSON']), 'XML') })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/Tournaments',
    sValidator('param', v.object({ format: v.optional(v.picklist(['XML', 'JSON']), 'XML') })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/Tournaments/:season',
    sValidator(
      'param',
      v.object({ format: v.optional(v.picklist(['XML', 'JSON']), 'XML'), season: v.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
