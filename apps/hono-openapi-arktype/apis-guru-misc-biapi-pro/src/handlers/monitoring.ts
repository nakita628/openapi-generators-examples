import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { type } from 'arktype'

export const monitoringHandler = new Hono().get(
  '/monitoring',
  describeRoute({
    description: '',
    responses: { '200': { description: 'standard HTTP response' } },
    summary: 'get performances stats on this instance',
    tags: ['Administration'],
  }),
  validator(
    'query',
    type({
      'period?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
