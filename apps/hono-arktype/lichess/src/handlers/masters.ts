import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const mastersHandler = new Hono()
  .get(
    '/masters',
    sValidator(
      'query',
      type({
        'fen?': 'string',
        'play?': 'string',
        'since?': 'string',
        'until?': 'string',
        'moves?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'topGames?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer <= 15'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/masters/pgn/:gameId', sValidator('param', type({ gameId: 'string' })), (c) => { throw new Error('Not implemented') })
