import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import { BuildsSchema } from '../components'

export const recentBuildsHandler = new Hono().get(
  '/recent-builds',
  describeRoute({
    description: 'Build summary for each of the last 30 recent builds, ordered by build_num.\n',
    responses: {
      '200': {
        content: { 'application/json': { schema: resolver(BuildsSchema) } },
        description: 'Build summary for each of the last 30 recent builds',
      },
    },
  }),
  validator(
    'query',
    type({
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer <= 100'),
      'offset?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
