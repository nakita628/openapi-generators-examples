import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const tftHandler = new Hono()
  .get(
    '/tft/league/v1/by-puuid/:puuid',
    sValidator('param', z.object({ puuid: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/tft/league/v1/challenger',
    sValidator(
      'query',
      z.object({ queue: z.enum(['RANKED_TFT', 'RANKED_TFT_DOUBLE_UP']).exactOptional() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/tft/league/v1/entries/:tier/:division',
    sValidator(
      'param',
      z.object({
        tier: z.enum(['DIAMOND', 'EMERALD', 'PLATINUM', 'GOLD', 'SILVER', 'BRONZE', 'IRON']),
        division: z.enum(['I', 'II', 'III', 'IV']),
      }),
    ),
    sValidator(
      'query',
      z.object({
        queue: z.enum(['RANKED_TFT', 'RANKED_TFT_DOUBLE_UP']).exactOptional(),
        page: z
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
    '/tft/league/v1/grandmaster',
    sValidator(
      'query',
      z.object({ queue: z.enum(['RANKED_TFT', 'RANKED_TFT_DOUBLE_UP']).exactOptional() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/tft/league/v1/master',
    sValidator(
      'query',
      z.object({ queue: z.enum(['RANKED_TFT', 'RANKED_TFT_DOUBLE_UP']).exactOptional() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/tft/league/v1/rated-ladders/:queue/top',
    sValidator('param', z.object({ queue: z.literal('RANKED_TFT_TURBO') })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/tft/match/v1/matches/by-puuid/:puuid/ids',
    sValidator('param', z.object({ puuid: z.string() })),
    sValidator(
      'query',
      z.object({
        start: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        endTime: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        startTime: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        count: z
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
    '/tft/match/v1/matches/:matchId',
    sValidator('param', z.object({ matchId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/tft/status/v1/platform-data', (c) => { throw new Error('Not implemented') })
  .get(
    '/tft/summoner/v1/summoners/by-puuid/:encryptedPUUID',
    sValidator('param', z.object({ encryptedPUUID: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/tft/summoner/v1/summoners/me', (c) => { throw new Error('Not implemented') })
