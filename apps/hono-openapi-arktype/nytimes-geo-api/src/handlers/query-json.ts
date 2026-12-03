import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import { EventSchema } from '../components'

export const queryJsonHandler = new Hono().get(
  '/query.json',
  describeRoute({
    description: 'Geographic API',
    responses: {
      '200': {
        content: {
          'application/json': { schema: resolver(type({ 'results?': type(EventSchema).array() })) },
        },
        description: 'An array of events',
      },
    },
    summary: 'Geographic API',
    tags: ['Events'],
  }),
  validator(
    'query',
    type({
      'name?': 'string',
      'latitude?': 'string',
      'longitude?': 'string',
      'elevation?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'sw?': 'string',
      'query?': 'string',
      'filter?': 'string',
      'date_range?': 'string',
      'facets?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('0 | 1'),
      'sort?': 'string',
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
