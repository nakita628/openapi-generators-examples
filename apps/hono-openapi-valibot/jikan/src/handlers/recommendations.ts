import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import { RecommendationsSchema } from '../components'

export const recommendationsHandler = new Hono()
  .get(
    '/recommendations/anime',
    describeRoute({
      tags: ['recommendations'],
      operationId: 'getRecentAnimeRecommendations',
      responses: {
        '200': {
          description: 'Returns recent anime recommendations',
          content: { 'application/json': { schema: resolver(RecommendationsSchema) } },
        },
        '400': { description: 'Error: Bad request. When required parameters were not supplied.' },
      },
    }),
    validator(
      'query',
      v.partial(
        v.object({
          page: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/recommendations/manga',
    describeRoute({
      tags: ['recommendations'],
      operationId: 'getRecentMangaRecommendations',
      responses: {
        '200': {
          description: 'Returns recent manga recommendations',
          content: { 'application/json': { schema: resolver(RecommendationsSchema) } },
        },
        '400': { description: 'Error: Bad request. When required parameters were not supplied.' },
      },
    }),
    validator(
      'query',
      v.partial(
        v.object({
          page: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
