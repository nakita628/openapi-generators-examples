import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const valHandler = new Hono()
  .get(
    '/val/match/console/v1/matches/:matchId',
    sValidator('param', type({ matchId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/val/match/console/v1/matchlists/by-puuid/:puuid',
    sValidator('param', type({ puuid: 'string' })),
    sValidator('query', type({ platformType: "'playstation' | 'xbox'" })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/val/match/console/v1/recent-matches/by-queue/:queue',
    sValidator(
      'param',
      type({
        queue:
          "'console_unrated' | 'console_swiftplay' | 'console_hurm' | 'console_deathmatch' | 'console_competitive' | 'console_skirmish2v2' | 'console_skirmishascension1v1' | 'console_skirmishascension2v2' | 'console_abilitydraftarena'",
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/val/console/ranked/v1/leaderboards/by-act/:actId',
    sValidator('param', type({ actId: 'string' })),
    sValidator(
      'query',
      type({
        platformType: "'playstation' | 'xbox'",
        'startIndex?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'size?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/val/content/v1/contents', sValidator('query', type({ 'locale?': 'string' })), (c) => { throw new Error('Not implemented') })
  .get(
    '/val/match/v1/matches/:matchId',
    sValidator('param', type({ matchId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/val/match/v1/matchlists/by-puuid/:puuid',
    sValidator('param', type({ puuid: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/val/match/v1/recent-matches/by-queue/:queue',
    sValidator(
      'param',
      type({
        queue:
          "'competitive' | 'unrated' | 'spikerush' | 'tournamentmode' | 'deathmatch' | 'onefa' | 'ggteam' | 'hurm' | 'swiftplay' | 'skirmish2v2' | 'skirmishascension1v1' | 'skirmishascension2v2' | 'test' | 'abilitydraftarena'",
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/val/ranked/v1/leaderboards/by-act/:actId',
    sValidator('param', type({ actId: 'string' })),
    sValidator(
      'query',
      type({
        'size?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'startIndex?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/val/status/v1/platform-data', (c) => { throw new Error('Not implemented') })
