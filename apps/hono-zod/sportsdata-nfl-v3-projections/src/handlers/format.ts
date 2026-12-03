import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const formatHandler = new Hono()
  .get(
    '/:format/DfsSlateOwnershipProjectionsBySlateID/:slateId',
    sValidator(
      'param',
      z.object({ format: z.enum(['XML', 'JSON']).default('XML'), slateId: z.string() }),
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
    '/:format/FantasyDefenseProjectionsByGame/:season/:week',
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
    '/:format/FantasyDefenseProjectionsBySeason/:season',
    sValidator(
      'param',
      z.object({ format: z.enum(['XML', 'JSON']).default('XML'), season: z.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/IdpPlayerGameProjectionStatsByPlayerID/:season/:week/:playerid',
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
    '/:format/IdpPlayerGameProjectionStatsByTeam/:season/:week/:team',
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
    '/:format/IdpPlayerGameProjectionStatsByWeek/:season/:week',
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
    '/:format/InjuredPlayers',
    sValidator('param', z.object({ format: z.enum(['XML', 'JSON']).default('XML') })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/PlayerGameProjectionStatsByPlayerID/:season/:week/:playerid',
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
    '/:format/PlayerGameProjectionStatsByTeam/:season/:week/:team',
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
    '/:format/PlayerGameProjectionStatsByWeek/:season/:week',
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
    '/:format/PlayerSeasonProjectionStats/:season',
    sValidator(
      'param',
      z.object({ format: z.enum(['XML', 'JSON']).default('XML'), season: z.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/PlayerSeasonProjectionStatsByPlayerID/:season/:playerid',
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
    '/:format/PlayerSeasonProjectionStatsByTeam/:season/:team',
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
    '/:format/UpcomingDfsSlateOwnershipProjections',
    sValidator('param', z.object({ format: z.enum(['XML', 'JSON']).default('XML') })),
    (c) => { throw new Error('Not implemented') },
  )
