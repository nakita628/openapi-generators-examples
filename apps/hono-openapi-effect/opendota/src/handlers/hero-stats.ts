import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import { Schema } from 'effect'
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
          'application/json; charset=utf-8': {
            schema: resolver(Schema.toStandardSchemaV1(Schema.Array(HeroStatsResponseSchema))),
          },
        },
      },
    },
  }),
  (c) => { throw new Error('Not implemented') },
)
