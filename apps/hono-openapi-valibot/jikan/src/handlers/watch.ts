import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
