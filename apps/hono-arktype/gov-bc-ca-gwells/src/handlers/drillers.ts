import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const drillersHandler = new Hono()
  .get(
    '/drillers/',
    sValidator(
      'query',
      type({
        'search?': 'string',
        'ordering?': 'string',
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'offset?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/drillers/names/', sValidator('query', type({ 'search?': 'string' })), (c) => { throw new Error('Not implemented') })
  .get(
    '/drillers/:person_guid/files/',
    sValidator('param', type({ person_guid: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
