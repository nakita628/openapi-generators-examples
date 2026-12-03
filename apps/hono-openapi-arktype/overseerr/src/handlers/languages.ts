import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import { type } from 'arktype'

export const languagesHandler = new Hono().get(
  '/languages',
  describeRoute({
    summary: 'Languages supported by TMDB',
    description: 'Returns a list of languages in a JSON object.',
    tags: ['tmdb'],
    responses: {
      '200': {
        description: 'Results',
        content: {
          'application/json': {
            schema: resolver(
              type(
                type({ 'iso_639_1?': 'string', 'english_name?': 'string', 'name?': 'string' }),
              ).array(),
            ),
          },
        },
      },
    },
  }),
  (c) => { throw new Error('Not implemented') },
)
