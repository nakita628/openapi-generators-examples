import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import { RankingsResponseSchema } from '../components'

export const rankingsHandler = new Hono().get(
  '/rankings',
  describeRoute({
    operationId: 'get_rankings',
    summary: 'GET /rankings',
    description: 'Top players by hero',
    tags: ['rankings'],
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json; charset=utf-8': { schema: resolver(RankingsResponseSchema) },
        },
      },
    },
  }),
  validator('query', v.object({ hero_id: v.string() })),
  (c) => { throw new Error('Not implemented') },
)
