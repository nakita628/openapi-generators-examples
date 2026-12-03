import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { type } from 'arktype'

export const tunnelauthHandler = new Hono()
  .get(
    '/tunnelauth',
    describeRoute({ responses: { '200': { description: 'Success' } }, tags: ['Authentication'] }),
    validator(
      'query',
      type({
        'id?': 'string',
        'cluster?': 'string',
        'name?': 'string',
        'port?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'pb?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/tunnelauth',
    describeRoute({ responses: { '200': { description: 'Success' } }, tags: ['Authentication'] }),
    validator(
      'query',
      type({
        'op?': 'string',
        'id?': 'string',
        'cluster?': 'string',
        'name?': 'string',
        'port?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
