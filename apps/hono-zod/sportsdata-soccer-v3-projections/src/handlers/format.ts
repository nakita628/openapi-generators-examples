import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const formatHandler = new Hono()
  .get(
    '/:format/DfsSlatesByDate/:date',
    sValidator('param', z.object({ format: z.enum(['json', 'xml']), date: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/InjuredPlayers/:competition',
    sValidator(
      'param',
      z.object({ format: z.enum(['xml', 'json']).default('xml'), competition: z.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/PlayerGameProjectionStatsByCompetition/:competition/:date',
    sValidator(
      'param',
      z.object({
        format: z.enum(['xml', 'json']).default('xml'),
        competition: z.string(),
        date: z.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/PlayerGameProjectionStatsByDate/:date',
    sValidator(
      'param',
      z.object({ format: z.enum(['xml', 'json']).default('xml'), date: z.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/PlayerGameProjectionStatsByPlayer/:date/:playerid',
    sValidator(
      'param',
      z.object({
        format: z.enum(['xml', 'json']).default('xml'),
        date: z.string(),
        playerid: z.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/UpcomingDfsSlatesByCompetition/:competitionId',
    sValidator('param', z.object({ format: z.enum(['json', 'xml']), competitionId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
