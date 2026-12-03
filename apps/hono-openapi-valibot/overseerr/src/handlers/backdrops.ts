import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import * as v from 'valibot'

export const backdropsHandler = new Hono().get(
  '/backdrops',
  describeRoute({
    summary: 'Get backdrops of trending items',
    description: 'Returns a list of backdrop image paths in a JSON array.',
    security: [],
    tags: ['tmdb'],
    responses: {
      '200': {
        description: 'Results',
        content: { 'application/json': { schema: resolver(v.array(v.string())) } },
      },
    },
  }),
  (c) => { throw new Error('Not implemented') },
)
