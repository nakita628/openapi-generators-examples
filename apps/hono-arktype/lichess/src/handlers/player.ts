import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { VariantKeySchema, SpeedSchema } from '../components'

export const playerHandler = new Hono().get(
  '/player',
  sValidator(
    'query',
    type({
      player: 'string',
      color: "'white' | 'black'",
      'variant?': VariantKeySchema,
      'fen?': 'string',
      'play?': 'string',
      'speeds?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(SpeedSchema).array(),
      ),
      'modes?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type("'casual' | 'rated'").array(),
      ),
      'since?': 'string',
      'until?': 'string',
      'moves?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'recentGames?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer <= 8'),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
