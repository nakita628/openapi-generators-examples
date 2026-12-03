import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import { Schema } from 'effect'

export const languagesHandler = new Hono().get(
  '/languages',
  describeRoute({
    summary: 'Languages supported by TMDB',
    description: 'Returns a list of languages in a JSON object.',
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
                    iso_639_1: Schema.optionalKey(
                      Schema.String.annotate({ jsonSchemaExamples: ['en'] }),
                    ),
                    english_name: Schema.optionalKey(
                      Schema.String.annotate({ jsonSchemaExamples: ['English'] }),
                    ),
                    name: Schema.optionalKey(
                      Schema.String.annotate({ jsonSchemaExamples: ['English'] }),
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
