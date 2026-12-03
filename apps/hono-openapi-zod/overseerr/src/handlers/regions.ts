import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import * as z from 'zod'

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
              z.array(
                z.object({
                  iso_3166_1: z
                    .string()
                    .meta({ examples: ['US'] })
                    .exactOptional(),
                  english_name: z
                    .string()
                    .meta({ examples: ['United States of America'] })
                    .exactOptional(),
                }),
              ),
            ),
          },
        },
      },
    },
  }),
  (c) => { throw new Error('Not implemented') },
)
