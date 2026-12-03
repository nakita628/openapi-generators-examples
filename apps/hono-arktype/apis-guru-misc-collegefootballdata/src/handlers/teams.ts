import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const teamsHandler = new Hono()
  .get('/teams', sValidator('query', type({ 'conference?': 'string' })), (c) => { throw new Error('Not implemented') })
  .get(
    '/teams/fbs',
    sValidator(
      'query',
      type({
        'year?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1869'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/teams/matchup',
    sValidator(
      'query',
      type({
        team1: 'string',
        team2: 'string',
        'minYear?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1869'),
        'maxYear?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1869'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
