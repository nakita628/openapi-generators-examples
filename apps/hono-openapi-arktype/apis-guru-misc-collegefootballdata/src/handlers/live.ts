import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import { LivePlayByPlaySchema } from '../components'

export const liveHandler = new Hono().get(
  '/live/plays',
  describeRoute({
    description: 'Get live metrics and PBP',
    operationId: 'getLivePlays',
    responses: {
      '200': {
        content: { 'application/json': { schema: resolver(LivePlayByPlaySchema) } },
        description: 'successful operation',
      },
    },
    summary: 'Live metrics and PBP (Patreon only)',
    tags: ['plays'],
  }),
  validator(
    'query',
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
