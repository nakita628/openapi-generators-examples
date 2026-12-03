import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema, SchemaTransformation } from 'effect'
import {
  MovieResultSchema,
  TvResultSchema,
  PersonResultSchema,
  GenreSchema,
  ProductionCompanySchema,
  NetworkSchema,
  SpokenLanguageSchema,
} from '../components'

export const discoverHandler = new Hono()
  .get(
    '/discover/movies',
    describeRoute({
      summary: 'Discover movies',
      description: 'Returns a list of movies in a JSON object.',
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
                    results: Schema.optionalKey(Schema.Array(MovieResultSchema)),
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
          genre: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [18] })),
          studio: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .annotate({ jsonSchemaExamples: [1] }),
          ),
          keywords: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['1,2'] })),
          sortBy: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['popularity.desc'] }),
          ),
          primaryReleaseDateGte: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['2022-01-01'] }),
          ),
          primaryReleaseDateLte: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['2023-01-01'] }),
          ),
          withRuntimeGte: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .annotate({ jsonSchemaExamples: [60] }),
          ),
          withRuntimeLte: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .annotate({ jsonSchemaExamples: [120] }),
          ),
          voteAverageGte: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .annotate({ jsonSchemaExamples: [7] }),
          ),
          voteAverageLte: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .annotate({ jsonSchemaExamples: [10] }),
          ),
          voteCountGte: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .annotate({ jsonSchemaExamples: [7] }),
          ),
          voteCountLte: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .annotate({ jsonSchemaExamples: [10] }),
          ),
          watchRegion: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['US'] })),
          watchProviders: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['8|9'] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/discover/movies/genre/:genreId',
    describeRoute({
      summary: 'Discover movies by genre',
      description: 'Returns a list of movies based on the provided genre ID in a JSON object.',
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
                    genre: Schema.optionalKey(GenreSchema),
                    results: Schema.optionalKey(Schema.Array(MovieResultSchema)),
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
        Schema.Struct({ genreId: Schema.String.annotate({ jsonSchemaExamples: ['1'] }) }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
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
    '/discover/movies/language/:language',
    describeRoute({
      summary: 'Discover movies by original language',
      description:
        'Returns a list of movies based on the provided ISO 639-1 language code in a JSON object.',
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
                    language: Schema.optionalKey(SpokenLanguageSchema),
                    results: Schema.optionalKey(Schema.Array(MovieResultSchema)),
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
        Schema.Struct({ language: Schema.String.annotate({ jsonSchemaExamples: ['en'] }) }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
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
    '/discover/movies/studio/:studioId',
    describeRoute({
      summary: 'Discover movies by studio',
      description: 'Returns a list of movies based on the provided studio ID in a JSON object.',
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
                    studio: Schema.optionalKey(ProductionCompanySchema),
                    results: Schema.optionalKey(Schema.Array(MovieResultSchema)),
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
        Schema.Struct({ studioId: Schema.String.annotate({ jsonSchemaExamples: ['1'] }) }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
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
    '/discover/movies/upcoming',
    describeRoute({
      summary: 'Upcoming movies',
      description: 'Returns a list of movies in a JSON object.',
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
                    results: Schema.optionalKey(Schema.Array(MovieResultSchema)),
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
    '/discover/tv',
    describeRoute({
      summary: 'Discover TV shows',
      description: 'Returns a list of TV shows in a JSON object.',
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
                    results: Schema.optionalKey(Schema.Array(TvResultSchema)),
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
          genre: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [18] })),
          network: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .annotate({ jsonSchemaExamples: [1] }),
          ),
          keywords: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['1,2'] })),
          sortBy: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['popularity.desc'] }),
          ),
          firstAirDateGte: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['2022-01-01'] }),
          ),
          firstAirDateLte: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['2023-01-01'] }),
          ),
          withRuntimeGte: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .annotate({ jsonSchemaExamples: [60] }),
          ),
          withRuntimeLte: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .annotate({ jsonSchemaExamples: [120] }),
          ),
          voteAverageGte: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .annotate({ jsonSchemaExamples: [7] }),
          ),
          voteAverageLte: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .annotate({ jsonSchemaExamples: [10] }),
          ),
          voteCountGte: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .annotate({ jsonSchemaExamples: [7] }),
          ),
          voteCountLte: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .annotate({ jsonSchemaExamples: [10] }),
          ),
          watchRegion: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['US'] })),
          watchProviders: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['8|9'] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/discover/tv/language/:language',
    describeRoute({
      summary: 'Discover TV shows by original language',
      description:
        'Returns a list of TV shows based on the provided ISO 639-1 language code in a JSON object.',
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
                    language: Schema.optionalKey(SpokenLanguageSchema),
                    results: Schema.optionalKey(Schema.Array(TvResultSchema)),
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
        Schema.Struct({ language: Schema.String.annotate({ jsonSchemaExamples: ['en'] }) }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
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
    '/discover/tv/genre/:genreId',
    describeRoute({
      summary: 'Discover TV shows by genre',
      description: 'Returns a list of TV shows based on the provided genre ID in a JSON object.',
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
                    genre: Schema.optionalKey(GenreSchema),
                    results: Schema.optionalKey(Schema.Array(TvResultSchema)),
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
        Schema.Struct({ genreId: Schema.String.annotate({ jsonSchemaExamples: ['1'] }) }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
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
    '/discover/tv/network/:networkId',
    describeRoute({
      summary: 'Discover TV shows by network',
      description: 'Returns a list of TV shows based on the provided network ID in a JSON object.',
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
                    network: Schema.optionalKey(NetworkSchema),
                    results: Schema.optionalKey(Schema.Array(TvResultSchema)),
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
        Schema.Struct({ networkId: Schema.String.annotate({ jsonSchemaExamples: ['1'] }) }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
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
    '/discover/tv/upcoming',
    describeRoute({
      summary: 'Discover Upcoming TV shows',
      description: 'Returns a list of upcoming TV shows in a JSON object.',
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
                    results: Schema.optionalKey(Schema.Array(TvResultSchema)),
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
    '/discover/trending',
    describeRoute({
      summary: 'Trending movies and TV',
      description: 'Returns a list of movies and TV shows in a JSON object.',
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
    '/discover/keyword/:keywordId/movies',
    describeRoute({
      summary: 'Get movies from keyword',
      description: 'Returns list of movies based on the provided keyword ID a JSON object.',
      tags: ['search'],
      responses: {
        '200': {
          description: 'List of movies',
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
                    results: Schema.optionalKey(Schema.Array(MovieResultSchema)),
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
          keywordId: Schema.String.check(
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
            .annotate({ jsonSchemaExamples: [207317] }),
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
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
    '/discover/genreslider/movie',
    describeRoute({
      summary: 'Get genre slider data for movies',
      description: 'Returns a list of genres with backdrops attached',
      tags: ['search'],
      responses: {
        '200': {
          description: 'Genre slider data returned',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Array(
                    Schema.Struct({
                      id: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [1] })),
                      backdrops: Schema.optionalKey(Schema.Array(Schema.String)),
                      name: Schema.optionalKey(
                        Schema.String.annotate({ jsonSchemaExamples: ['Genre Name'] }),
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
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          language: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['en'] })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/discover/genreslider/tv',
    describeRoute({
      summary: 'Get genre slider data for TV series',
      description: 'Returns a list of genres with backdrops attached',
      tags: ['search'],
      responses: {
        '200': {
          description: 'Genre slider data returned',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Array(
                    Schema.Struct({
                      id: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [1] })),
                      backdrops: Schema.optionalKey(Schema.Array(Schema.String)),
                      name: Schema.optionalKey(
                        Schema.String.annotate({ jsonSchemaExamples: ['Genre Name'] }),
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
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          language: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['en'] })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/discover/watchlist',
    describeRoute({
      summary: 'Get the Plex watchlist.',
      tags: ['search'],
      responses: {
        '200': {
          description: 'Watchlist data returned',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    page: Schema.optionalKey(Schema.Number),
                    totalPages: Schema.optionalKey(Schema.Number),
                    totalResults: Schema.optionalKey(Schema.Number),
                    results: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          tmdbId: Schema.optionalKey(
                            Schema.Number.annotate({ jsonSchemaExamples: [1] }),
                          ),
                          ratingKey: Schema.optionalKey(Schema.String),
                          type: Schema.optionalKey(Schema.String),
                          title: Schema.optionalKey(Schema.String),
                        }),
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
