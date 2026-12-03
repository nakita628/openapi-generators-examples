import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import { WatchEpisodesSchema, WatchPromosSchema } from '../components'

export const watchHandler = new Hono()
  .get(
    '/watch/episodes',
    describeRoute({
      tags: ['watch'],
      operationId: 'getWatchRecentEpisodes',
      responses: {
        '200': {
          description: 'Returns Recently Added Episodes',
          content: { 'application/json': { schema: resolver(WatchEpisodesSchema) } },
        },
        '400': { description: 'Error: Bad request. When required parameters were not supplied.' },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/watch/episodes/popular',
    describeRoute({
      tags: ['watch'],
      operationId: 'getWatchPopularEpisodes',
      responses: {
        '200': {
          description: 'Returns Popular Episodes',
          content: { 'application/json': { schema: resolver(WatchEpisodesSchema) } },
        },
        '400': { description: 'Error: Bad request. When required parameters were not supplied.' },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/watch/promos',
    describeRoute({
      tags: ['watch'],
      operationId: 'getWatchRecentPromos',
      responses: {
        '200': {
          description: 'Returns Recently Added Promotional Videos',
          content: { 'application/json': { schema: resolver(WatchPromosSchema) } },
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
    '/watch/promos/popular',
    describeRoute({
      tags: ['watch'],
      operationId: 'getWatchPopularPromos',
      responses: {
        '200': {
          description: 'Returns Popular Promotional Videos',
          content: { 'application/json': { schema: resolver(WatchPromosSchema) } },
        },
        '400': { description: 'Error: Bad request. When required parameters were not supplied.' },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
