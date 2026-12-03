import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema, SchemaTransformation } from 'effect'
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
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(RecommendationsSchema)),
            },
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
    '/recommendations/manga',
    describeRoute({
      tags: ['recommendations'],
      operationId: 'getRecentMangaRecommendations',
      responses: {
        '200': {
          description: 'Returns recent manga recommendations',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(RecommendationsSchema)),
            },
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
