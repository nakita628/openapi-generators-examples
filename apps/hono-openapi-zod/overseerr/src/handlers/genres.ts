import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'

export const genresHandler = new Hono()
  .get(
    '/genres/movie',
    describeRoute({
      summary: 'Get list of official TMDB movie genres',
      description: 'Returns a list of genres in a JSON array.',
      tags: ['tmdb'],
      responses: {
        '200': {
          description: 'Results',
          content: {
            'application/json': {
              schema: resolver(
                z.array(
                  z.object({
                    id: z
                      .number()
                      .meta({ examples: [10751] })
                      .exactOptional(),
                    name: z
                      .string()
                      .meta({ examples: ['Family'] })
                      .exactOptional(),
                  }),
                ),
              ),
            },
          },
        },
      },
    }),
    validator(
      'query',
      z.object({
        language: z
          .string()
          .meta({ examples: ['en'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/genres/tv',
    describeRoute({
      summary: 'Get list of official TMDB movie genres',
      description: 'Returns a list of genres in a JSON array.',
      tags: ['tmdb'],
      responses: {
        '200': {
          description: 'Results',
          content: {
            'application/json': {
              schema: resolver(
                z.array(
                  z.object({
                    id: z
                      .number()
                      .meta({ examples: [18] })
                      .exactOptional(),
                    name: z
                      .string()
                      .meta({ examples: ['Drama'] })
                      .exactOptional(),
                  }),
                ),
              ),
            },
          },
        },
      },
    }),
    validator(
      'query',
      z.object({
        language: z
          .string()
          .meta({ examples: ['en'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
