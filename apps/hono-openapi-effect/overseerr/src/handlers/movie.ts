import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema, SchemaTransformation } from 'effect'
import { MovieResultSchema, MovieDetailsSchema } from '../components'

export const movieHandler = new Hono()
  .get(
    '/movie/:movieId',
    describeRoute({
      summary: 'Get movie details',
      description: 'Returns full movie details in a JSON object.',
      tags: ['movies'],
      responses: {
        '200': {
          description: 'Movie details',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(MovieDetailsSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          movieId: Schema.String.check(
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
            .annotate({ jsonSchemaExamples: [337401] }),
        }),
      ),
    ),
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
    '/movie/:movieId/recommendations',
    describeRoute({
      summary: 'Get recommended movies',
      description:
        'Returns list of recommended movies based on provided movie ID in a JSON object.',
      tags: ['movies'],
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
          movieId: Schema.String.check(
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
            .annotate({ jsonSchemaExamples: [337401] }),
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
    '/movie/:movieId/similar',
    describeRoute({
      summary: 'Get similar movies',
      description: 'Returns list of similar movies based on the provided movieId in a JSON object.',
      tags: ['movies'],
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
          movieId: Schema.String.check(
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
            .annotate({ jsonSchemaExamples: [337401] }),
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
    '/movie/:movieId/ratings',
    describeRoute({
      summary: 'Get movie ratings',
      description: 'Returns ratings based on the provided movieId in a JSON object.',
      tags: ['movies'],
      responses: {
        '200': {
          description: 'Ratings returned',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    title: Schema.optionalKey(
                      Schema.String.annotate({ jsonSchemaExamples: ['Mulan'] }),
                    ),
                    year: Schema.optionalKey(
                      Schema.Number.annotate({ jsonSchemaExamples: [2020] }),
                    ),
                    url: Schema.optionalKey(
                      Schema.String.annotate({
                        jsonSchemaExamples: ['http://www.rottentomatoes.com/m/mulan_2020/'],
                      }),
                    ),
                    criticsScore: Schema.optionalKey(
                      Schema.Number.annotate({ jsonSchemaExamples: [85] }),
                    ),
                    criticsRating: Schema.optionalKey(
                      Schema.Literals(['Rotten', 'Fresh', 'Certified Fresh']),
                    ),
                    audienceScore: Schema.optionalKey(
                      Schema.Number.annotate({ jsonSchemaExamples: [65] }),
                    ),
                    audienceRating: Schema.optionalKey(Schema.Literals(['Spilled', 'Upright'])),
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
          movieId: Schema.String.check(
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
            .annotate({ jsonSchemaExamples: [337401] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/movie/:movieId/ratingscombined',
    describeRoute({
      summary: 'Get RT and IMDB movie ratings combined',
      description:
        'Returns ratings from RottenTomatoes and IMDB based on the provided movieId in a JSON object.',
      tags: ['movies'],
      responses: {
        '200': {
          description: 'Ratings returned',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    rt: Schema.optionalKey(
                      Schema.Struct({
                        title: Schema.optionalKey(
                          Schema.String.annotate({ jsonSchemaExamples: ['Mulan'] }),
                        ),
                        year: Schema.optionalKey(
                          Schema.Number.annotate({ jsonSchemaExamples: [2020] }),
                        ),
                        url: Schema.optionalKey(
                          Schema.String.annotate({
                            jsonSchemaExamples: ['http://www.rottentomatoes.com/m/mulan_2020/'],
                          }),
                        ),
                        criticsScore: Schema.optionalKey(
                          Schema.Number.annotate({ jsonSchemaExamples: [85] }),
                        ),
                        criticsRating: Schema.optionalKey(
                          Schema.Literals(['Rotten', 'Fresh', 'Certified Fresh']),
                        ),
                        audienceScore: Schema.optionalKey(
                          Schema.Number.annotate({ jsonSchemaExamples: [65] }),
                        ),
                        audienceRating: Schema.optionalKey(Schema.Literals(['Spilled', 'Upright'])),
                      }),
                    ),
                    imdb: Schema.optionalKey(
                      Schema.Struct({
                        title: Schema.optionalKey(
                          Schema.String.annotate({ jsonSchemaExamples: ['I am Legend'] }),
                        ),
                        url: Schema.optionalKey(
                          Schema.String.annotate({
                            jsonSchemaExamples: ['https://www.imdb.com/title/tt0480249'],
                          }),
                        ),
                        criticsScore: Schema.optionalKey(
                          Schema.Number.annotate({ jsonSchemaExamples: [6.5] }),
                        ),
                      }),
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
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          movieId: Schema.String.check(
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
            .annotate({ jsonSchemaExamples: [337401] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
