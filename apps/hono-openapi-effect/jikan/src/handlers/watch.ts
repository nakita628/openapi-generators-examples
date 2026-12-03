import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema, SchemaTransformation } from 'effect'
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
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(WatchEpisodesSchema)),
            },
          },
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
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(WatchEpisodesSchema)),
            },
          },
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
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(WatchPromosSchema)) },
          },
        },
        '400': { description: 'Error: Bad request. When required parameters were not supplied.' },
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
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
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(WatchPromosSchema)) },
          },
        },
        '400': { description: 'Error: Bad request. When required parameters were not supplied.' },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
