import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Effect, Schema, SchemaTransformation } from 'effect'

export const discoverHandler = new Hono()
  .get(
    '/discover/movies',
    sValidator(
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
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ genreId: Schema.String.annotate({ jsonSchemaExamples: ['1'] }) }),
      ),
    ),
    sValidator(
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
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ language: Schema.String.annotate({ jsonSchemaExamples: ['en'] }) }),
      ),
    ),
    sValidator(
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
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ studioId: Schema.String.annotate({ jsonSchemaExamples: ['1'] }) }),
      ),
    ),
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ language: Schema.String.annotate({ jsonSchemaExamples: ['en'] }) }),
      ),
    ),
    sValidator(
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
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ genreId: Schema.String.annotate({ jsonSchemaExamples: ['1'] }) }),
      ),
    ),
    sValidator(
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
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ networkId: Schema.String.annotate({ jsonSchemaExamples: ['1'] }) }),
      ),
    ),
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
