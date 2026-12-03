import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import { type } from 'arktype'

export const regionsHandler = new Hono().get(
  '/regions',
  describeRoute({
    summary: 'Regions supported by TMDB',
    description: 'Returns a list of regions in a JSON object.',
    tags: ['tmdb'],
    responses: {
      '200': {
        description: 'Results',
        content: {
          'application/json': {
            schema: resolver(
              type(type({ 'iso_3166_1?': 'string', 'english_name?': 'string' })).array(),
            ),
          },
        },
      },
    },
  }),
  (c) => { throw new Error('Not implemented') },
)
