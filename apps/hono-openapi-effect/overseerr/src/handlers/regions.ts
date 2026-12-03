import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import { Schema } from 'effect'

export const regionsHandler = new Hono().get(
  '/regions',
  describeRoute({
    summary: 'Regions supported by TMDB',
    description: 'Returns a list of regions in a JSON object.',
    tags: ['tmdb'],
    responses: {
      '200': {
        description: 'Results',
        content: {
          'application/json': {
            schema: resolver(
              Schema.toStandardSchemaV1(
                Schema.Array(
                  Schema.Struct({
                    iso_3166_1: Schema.optionalKey(
                      Schema.String.annotate({ jsonSchemaExamples: ['US'] }),
                    ),
                    english_name: Schema.optionalKey(
                      Schema.String.annotate({ jsonSchemaExamples: ['United States of America'] }),
                    ),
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
