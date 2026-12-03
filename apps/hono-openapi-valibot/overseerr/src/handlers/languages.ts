import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import * as v from 'valibot'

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
              v.array(
                v.partial(
                  v.object({
                    iso_639_1: v.pipe(v.string(), v.metadata({ examples: ['en'] })),
                    english_name: v.pipe(v.string(), v.metadata({ examples: ['English'] })),
                    name: v.pipe(v.string(), v.metadata({ examples: ['English'] })),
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
