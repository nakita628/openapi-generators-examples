import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const tftHandler = new Hono()
  .get(
    '/tft/league/v1/by-puuid/:puuid',
    sValidator('param', v.object({ puuid: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/tft/league/v1/challenger',
    sValidator(
      'query',
      v.partial(v.object({ queue: v.picklist(['RANKED_TFT', 'RANKED_TFT_DOUBLE_UP']) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/tft/league/v1/entries/:tier/:division',
    sValidator(
      'param',
      v.object({
        tier: v.picklist(['DIAMOND', 'EMERALD', 'PLATINUM', 'GOLD', 'SILVER', 'BRONZE', 'IRON']),
        division: v.picklist(['I', 'II', 'III', 'IV']),
      }),
    ),
    sValidator(
      'query',
      v.partial(
        v.object({
          queue: v.picklist(['RANKED_TFT', 'RANKED_TFT_DOUBLE_UP']),
          page: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/tft/league/v1/grandmaster',
    sValidator(
      'query',
      v.partial(v.object({ queue: v.picklist(['RANKED_TFT', 'RANKED_TFT_DOUBLE_UP']) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/tft/league/v1/master',
    sValidator(
      'query',
      v.partial(v.object({ queue: v.picklist(['RANKED_TFT', 'RANKED_TFT_DOUBLE_UP']) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/tft/league/v1/rated-ladders/:queue/top',
    sValidator('param', v.object({ queue: v.literal('RANKED_TFT_TURBO') })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/tft/match/v1/matches/by-puuid/:puuid/ids',
    sValidator('param', v.object({ puuid: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          start: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          endTime: v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          startTime: v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          count: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/tft/match/v1/matches/:matchId',
    sValidator('param', v.object({ matchId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/tft/status/v1/platform-data', (c) => { throw new Error('Not implemented') })
  .get(
    '/tft/summoner/v1/summoners/by-puuid/:encryptedPUUID',
    sValidator('param', v.object({ encryptedPUUID: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/tft/summoner/v1/summoners/me', (c) => { throw new Error('Not implemented') })
