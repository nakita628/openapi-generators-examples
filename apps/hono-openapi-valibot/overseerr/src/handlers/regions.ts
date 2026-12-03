import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import * as v from 'valibot'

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
              v.array(
                v.partial(
                  v.object({
                    iso_3166_1: v.pipe(v.string(), v.metadata({ examples: ['US'] })),
                    english_name: v.pipe(
                      v.string(),
                      v.metadata({ examples: ['United States of America'] }),
                    ),
                  }),
                ),
              ),
            ),
          },
        },
      },
    },
  }),
  (c) => { throw new Error('Not implemented') },
)
