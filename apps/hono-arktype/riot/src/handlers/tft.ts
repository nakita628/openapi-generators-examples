import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const tftHandler = new Hono()
  .get('/tft/league/v1/by-puuid/:puuid', sValidator('param', type({ puuid: 'string' })), (c) => { throw new Error('Not implemented') })
  .get(
    '/tft/league/v1/challenger',
    sValidator('query', type({ 'queue?': "'RANKED_TFT' | 'RANKED_TFT_DOUBLE_UP'" })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/tft/league/v1/entries/:tier/:division',
    sValidator(
      'param',
      type({
        tier: "'DIAMOND' | 'EMERALD' | 'PLATINUM' | 'GOLD' | 'SILVER' | 'BRONZE' | 'IRON'",
        division: "'I' | 'II' | 'III' | 'IV'",
      }),
    ),
    sValidator(
      'query',
      type({
        'queue?': "'RANKED_TFT' | 'RANKED_TFT_DOUBLE_UP'",
        'page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/tft/league/v1/grandmaster',
    sValidator('query', type({ 'queue?': "'RANKED_TFT' | 'RANKED_TFT_DOUBLE_UP'" })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/tft/league/v1/master',
    sValidator('query', type({ 'queue?': "'RANKED_TFT' | 'RANKED_TFT_DOUBLE_UP'" })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/tft/league/v1/rated-ladders/:queue/top',
    sValidator('param', type({ queue: "'RANKED_TFT_TURBO'" })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/tft/match/v1/matches/by-puuid/:puuid/ids',
    sValidator('param', type({ puuid: 'string' })),
    sValidator(
      'query',
      type({
        'start?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'endTime?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'startTime?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'count?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/tft/match/v1/matches/:matchId',
    sValidator('param', type({ matchId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/tft/status/v1/platform-data', (c) => { throw new Error('Not implemented') })
  .get(
    '/tft/summoner/v1/summoners/by-puuid/:encryptedPUUID',
    sValidator('param', type({ encryptedPUUID: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/tft/summoner/v1/summoners/me', (c) => { throw new Error('Not implemented') })
