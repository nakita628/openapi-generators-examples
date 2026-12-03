import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
      type({
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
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
      type({
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
