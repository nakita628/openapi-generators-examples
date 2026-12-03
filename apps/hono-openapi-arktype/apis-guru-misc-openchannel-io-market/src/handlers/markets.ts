import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import { MarketSchema } from '../components'

export const marketsHandler = new Hono().get(
  '/markets/this',
  describeRoute({
    responses: {
      '400': { description: 'Bad Request - Required parameters are missing, malformed or invalid' },
      default: { content: { '*/*': { schema: resolver(MarketSchema) } }, description: 'OK' },
    },
    summary: 'Returns the current marketplace',
    tags: ['markets : This marketplace'],
  }),
  (c) => { throw new Error('Not implemented') },
)
