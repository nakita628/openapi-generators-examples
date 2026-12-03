import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import * as z from 'zod'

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
              z.array(
                z.object({
                  iso_639_1: z
                    .string()
                    .meta({ examples: ['en'] })
                    .exactOptional(),
                  english_name: z
                    .string()
                    .meta({ examples: ['English'] })
                    .exactOptional(),
                  name: z
                    .string()
                    .meta({ examples: ['English'] })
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
