import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const draftHandler = new Hono()
  .get(
    '/draft/picks',
    sValidator(
      'query',
      type({
        'year?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'nflTeam?': 'string',
        'college?': 'string',
        'conference?': 'string',
        'position?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/draft/positions', (c) => { throw new Error('Not implemented') })
  .get('/draft/teams', (c) => { throw new Error('Not implemented') })
