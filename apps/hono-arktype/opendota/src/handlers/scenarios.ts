import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const scenariosHandler = new Hono()
  .get(
    '/scenarios/itemTimings',
    sValidator(
      'query',
      type({
        'item?': 'string',
        'hero_id?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/scenarios/laneRoles',
    sValidator(
      'query',
      type({
        'lane_role?': 'string',
        'hero_id?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/scenarios/misc', sValidator('query', type({ 'scenario?': 'string' })), (c) => { throw new Error('Not implemented') })
