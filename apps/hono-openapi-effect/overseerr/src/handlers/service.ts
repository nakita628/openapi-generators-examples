import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema, SchemaTransformation } from 'effect'
import {
  RadarrSettingsSchema,
  SonarrSettingsSchema,
  ServiceProfileSchema,
  SonarrSeriesSchema,
} from '../components'

export const serviceHandler = new Hono()
  .get(
    '/service/radarr',
    describeRoute({
      summary: 'Get non-sensitive Radarr server list',
      description: 'Returns a list of Radarr server IDs and names in a JSON object.',
      tags: ['service'],
      responses: {
        '200': {
          description: 'Request successful',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(RadarrSettingsSchema))),
            },
          },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/service/radarr/:radarrId',
    describeRoute({
      summary: 'Get Radarr server quality profiles and root folders',
      description:
        "Returns a Radarr server's quality profile and root folder details in a JSON object.",
      tags: ['service'],
      responses: {
        '200': {
          description: 'Request successful',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    server: Schema.optionalKey(RadarrSettingsSchema),
                    profiles: Schema.optionalKey(ServiceProfileSchema),
                  }),
                ),
              ),
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          radarrId: Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .annotate({ jsonSchemaExamples: [0] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/service/sonarr',
    describeRoute({
      summary: 'Get non-sensitive Sonarr server list',
      description: 'Returns a list of Sonarr server IDs and names in a JSON object.',
      tags: ['service'],
      responses: {
        '200': {
          description: 'Request successful',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(SonarrSettingsSchema))),
            },
          },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/service/sonarr/:sonarrId',
    describeRoute({
      summary: 'Get Sonarr server quality profiles and root folders',
      description:
        "Returns a Sonarr server's quality profile and root folder details in a JSON object.",
      tags: ['service'],
      responses: {
        '200': {
          description: 'Request successful',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    server: Schema.optionalKey(SonarrSettingsSchema),
                    profiles: Schema.optionalKey(ServiceProfileSchema),
                  }),
                ),
              ),
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          sonarrId: Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .annotate({ jsonSchemaExamples: [0] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/service/sonarr/lookup/:tmdbId',
    describeRoute({
      summary: 'Get series from Sonarr',
      description: 'Returns a list of series returned by searching for the name in Sonarr.',
      tags: ['service'],
      responses: {
        '200': {
          description: 'Request successful',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(SonarrSeriesSchema))),
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          tmdbId: Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .annotate({ jsonSchemaExamples: [0] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
