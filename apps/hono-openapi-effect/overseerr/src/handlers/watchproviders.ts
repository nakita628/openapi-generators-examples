import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import { WatchProviderDetailsSchema, WatchProviderRegionSchema } from '../components'

export const watchprovidersHandler = new Hono()
  .get(
    '/watchproviders/regions',
    describeRoute({
      summary: 'Get watch provider regions',
      description: 'Returns a list of all available watch provider regions.\n',
      tags: ['other'],
      responses: {
        '200': {
          description: 'Watch provider regions returned',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(WatchProviderRegionSchema))),
            },
          },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/watchproviders/movies',
    describeRoute({
      summary: 'Get watch provider movies',
      description: 'Returns a list of all available watch providers for movies.\n',
      tags: ['other'],
      responses: {
        '200': {
          description: 'Watch providers for movies returned',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(WatchProviderDetailsSchema))),
            },
          },
        },
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({ watchRegion: Schema.String.annotate({ jsonSchemaExamples: ['US'] }) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/watchproviders/tv',
    describeRoute({
      summary: 'Get watch provider series',
      description: 'Returns a list of all available watch providers for series.\n',
      tags: ['other'],
      responses: {
        '200': {
          description: 'Watch providers for series returned',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(WatchProviderDetailsSchema))),
            },
          },
        },
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({ watchRegion: Schema.String.annotate({ jsonSchemaExamples: ['US'] }) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
