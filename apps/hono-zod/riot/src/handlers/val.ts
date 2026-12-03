import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const valHandler = new Hono()
  .get(
    '/val/match/console/v1/matches/:matchId',
    sValidator('param', z.object({ matchId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/val/match/console/v1/matchlists/by-puuid/:puuid',
    sValidator('param', z.object({ puuid: z.string() })),
    sValidator('query', z.object({ platformType: z.enum(['playstation', 'xbox']) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/val/match/console/v1/recent-matches/by-queue/:queue',
    sValidator(
      'param',
      z.object({
        queue: z.enum([
          'console_unrated',
          'console_swiftplay',
          'console_hurm',
          'console_deathmatch',
          'console_competitive',
          'console_skirmish2v2',
          'console_skirmishascension1v1',
          'console_skirmishascension2v2',
          'console_abilitydraftarena',
        ]),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/val/console/ranked/v1/leaderboards/by-act/:actId',
    sValidator('param', z.object({ actId: z.string() })),
    sValidator(
      'query',
      z.object({
        platformType: z.enum(['playstation', 'xbox']),
        startIndex: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/val/content/v1/contents',
    sValidator('query', z.object({ locale: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/val/match/v1/matches/:matchId',
    sValidator('param', z.object({ matchId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/val/match/v1/matchlists/by-puuid/:puuid',
    sValidator('param', z.object({ puuid: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/val/match/v1/recent-matches/by-queue/:queue',
    sValidator(
      'param',
      z.object({
        queue: z.enum([
          'competitive',
          'unrated',
          'spikerush',
          'tournamentmode',
          'deathmatch',
          'onefa',
          'ggteam',
          'hurm',
          'swiftplay',
          'skirmish2v2',
          'skirmishascension1v1',
          'skirmishascension2v2',
          'test',
          'abilitydraftarena',
        ]),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/val/ranked/v1/leaderboards/by-act/:actId',
    sValidator('param', z.object({ actId: z.string() })),
    sValidator(
      'query',
      z.object({
        size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        startIndex: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/val/status/v1/platform-data', (c) => { throw new Error('Not implemented') })
