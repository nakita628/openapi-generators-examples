import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import * as v from 'valibot'
import { HeroStatsResponseSchema } from '../components'

export const heroStatsHandler = new Hono().get(
  '/heroStats',
  describeRoute({
    operationId: 'get_hero_stats',
    summary: 'GET /heroStats',
    description: 'Get stats about hero performance in recent matches',
    tags: ['hero stats'],
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json; charset=utf-8': { schema: resolver(v.array(HeroStatsResponseSchema)) },
        },
      },
    },
  }),
  (c) => { throw new Error('Not implemented') },
)
