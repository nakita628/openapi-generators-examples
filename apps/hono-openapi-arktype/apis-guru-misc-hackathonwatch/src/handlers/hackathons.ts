import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { type } from 'arktype'

export const hackathonsHandler = new Hono()
  .get(
    '/hackathons/coming.json',
    describeRoute({
      operationId: 'GET-hackathons-coming---format-',
      responses: { '200': { description: 'No response was specified' } },
      summary: 'Return a list of coming hackathons',
      tags: ['hackathons'],
    }),
    validator(
      'query',
      type({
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
    '/hackathons/:id.json',
    describeRoute({
      operationId: 'GET-hackathons--id---format-',
      responses: { '200': { description: 'No response was specified' } },
      summary: 'Return the detail of a given hackathon',
      tags: ['hackathons'],
    }),
    validator(
      'param',
      type({
        id: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
