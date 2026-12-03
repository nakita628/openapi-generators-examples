import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema, SchemaTransformation } from 'effect'
import {
  MovieResultSchema,
  TvResultSchema,
  PersonResultSchema,
  CompanySchema,
  KeywordSchema,
} from '../components'

export const searchHandler = new Hono()
  .get(
    '/search',
    describeRoute({
      summary: 'Search for movies, TV shows, or people',
      description: 'Returns a list of movies, TV shows, or people a JSON object.',
      tags: ['search'],
      responses: {
        '200': {
          description: 'Results',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    page: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [1] })),
                    totalPages: Schema.optionalKey(
                      Schema.Number.annotate({ jsonSchemaExamples: [20] }),
                    ),
                    totalResults: Schema.optionalKey(
                      Schema.Number.annotate({ jsonSchemaExamples: [200] }),
                    ),
                    results: Schema.optionalKey(
                      Schema.Array(
                        Schema.Union([MovieResultSchema, TvResultSchema, PersonResultSchema]),
                      ),
                    ),
                  }),
                ),
              ),
            },
          },
        },
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          query: Schema.String.annotate({ jsonSchemaExamples: ['Mulan'] }),
          page: Schema.String.check(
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
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(1)))
            .annotate({ jsonSchemaExamples: [1] }),
          language: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['en'] })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/search/keyword',
    describeRoute({
      summary: 'Search for keywords',
      description: 'Returns a list of TMDB keywords matching the search query',
      tags: ['search'],
      responses: {
        '200': {
          description: 'Results',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    page: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [1] })),
                    totalPages: Schema.optionalKey(
                      Schema.Number.annotate({ jsonSchemaExamples: [20] }),
                    ),
                    totalResults: Schema.optionalKey(
                      Schema.Number.annotate({ jsonSchemaExamples: [200] }),
                    ),
                    results: Schema.optionalKey(Schema.Array(KeywordSchema)),
                  }),
                ),
              ),
            },
          },
        },
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          query: Schema.String.annotate({ jsonSchemaExamples: ['christmas'] }),
          page: Schema.String.check(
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
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(1)))
            .annotate({ jsonSchemaExamples: [1] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/search/company',
    describeRoute({
      summary: 'Search for companies',
      description:
        'Returns a list of TMDB companies matching the search query. (Will not return origin country)',
      tags: ['search'],
      responses: {
        '200': {
          description: 'Results',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    page: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [1] })),
                    totalPages: Schema.optionalKey(
                      Schema.Number.annotate({ jsonSchemaExamples: [20] }),
                    ),
                    totalResults: Schema.optionalKey(
                      Schema.Number.annotate({ jsonSchemaExamples: [200] }),
                    ),
                    results: Schema.optionalKey(Schema.Array(CompanySchema)),
                  }),
                ),
              ),
            },
          },
        },
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          query: Schema.String.annotate({ jsonSchemaExamples: ['Disney'] }),
          page: Schema.String.check(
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
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(1)))
            .annotate({ jsonSchemaExamples: [1] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
