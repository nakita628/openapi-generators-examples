import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema, SchemaTransformation } from 'effect'
import {
  AnimeSearchQueryRatingSchema,
  AnimeSearchQueryTypeSchema,
  MangaSearchQueryTypeSchema,
  TopAnimeFilterSchema,
  TopMangaFilterSchema,
  TopReviewsTypeEnumSchema,
  AnimeSearchSchema,
  CharactersSearchSchema,
  PaginationSchema,
  UserMetaSchema,
  AnimeMetaSchema,
  MangaMetaSchema,
  MangaSearchSchema,
  PeopleSearchSchema,
  MangaReviewSchema,
  AnimeReviewSchema,
} from '../components'

export const topHandler = new Hono()
  .get(
    '/top/anime',
    describeRoute({
      tags: ['top'],
      operationId: 'getTopAnime',
      responses: {
        '200': {
          description: 'Returns top anime',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(AnimeSearchSchema)) },
          },
        },
        '400': { description: 'Error: Bad request. When required parameters were not supplied.' },
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          type: Schema.optionalKey(AnimeSearchQueryTypeSchema),
          filter: Schema.optionalKey(TopAnimeFilterSchema),
          rating: Schema.optionalKey(AnimeSearchQueryRatingSchema),
          sfw: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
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
          limit: Schema.optionalKey(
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
    '/top/manga',
    describeRoute({
      tags: ['top'],
      operationId: 'getTopManga',
      responses: {
        '200': {
          description: 'Returns top manga',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(MangaSearchSchema)) },
          },
        },
        '400': { description: 'Error: Bad request. When required parameters were not supplied.' },
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          type: Schema.optionalKey(MangaSearchQueryTypeSchema),
          filter: Schema.optionalKey(TopMangaFilterSchema),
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
          limit: Schema.optionalKey(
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
    '/top/people',
    describeRoute({
      tags: ['top'],
      operationId: 'getTopPeople',
      responses: {
        '200': {
          description: 'Returns top people',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(PeopleSearchSchema)) },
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
          limit: Schema.optionalKey(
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
    '/top/characters',
    describeRoute({
      tags: ['top'],
      operationId: 'getTopCharacters',
      responses: {
        '200': {
          description: 'Returns top characters',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(CharactersSearchSchema)),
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
          limit: Schema.optionalKey(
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
    '/top/reviews',
    describeRoute({
      tags: ['top'],
      operationId: 'getTopReviews',
      responses: {
        '200': {
          description: 'Returns top reviews',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    data: Schema.optionalKey(
                      (() => {
                        const M0 = Schema.Struct({
                          data: Schema.optionalKey(
                            Schema.Array(
                              Schema.Union([
                                (() => {
                                  const M0 = Schema.Struct({
                                    user: Schema.optionalKey(UserMetaSchema),
                                  })
                                  const M1 = Schema.Struct({
                                    anime: Schema.optionalKey(AnimeMetaSchema),
                                  })
                                  const M2 = AnimeReviewSchema
                                  const isAll = (
                                    input: unknown,
                                  ): input is typeof M0.Type & typeof M1.Type & typeof M2.Type =>
                                    Schema.is(M0)(input) &&
                                    Schema.is(M1)(input) &&
                                    Schema.is(M2)(input)
                                  return Schema.Unknown.pipe(
                                    Schema.decodeTo(Schema.declare(isAll), {
                                      decode: SchemaGetter.transformEffect((input) =>
                                        Effect.all([
                                          Schema.decodeUnknownEffect(M0)(input),
                                          Schema.decodeUnknownEffect(M1)(input),
                                          Schema.decodeUnknownEffect(M2)(input),
                                        ]).pipe(
                                          Effect.mapError((error) => error.issue),
                                          Effect.flatMap((values) => {
                                            const merged = values.every(
                                              (value) =>
                                                typeof value === 'object' &&
                                                value !== null &&
                                                !Array.isArray(value),
                                            )
                                              ? Object.assign({}, ...values)
                                              : values[0]
                                            return isAll(merged)
                                              ? Effect.succeed(merged)
                                              : Effect.fail(
                                                  new SchemaIssue.InvalidValue(undefined, merged),
                                                )
                                          }),
                                        ),
                                      ),
                                      encode: SchemaGetter.passthrough({ strict: false }),
                                    }),
                                  )
                                })(),
                                (() => {
                                  const M0 = Schema.Struct({
                                    user: Schema.optionalKey(UserMetaSchema),
                                  })
                                  const M1 = Schema.Struct({
                                    manga: Schema.optionalKey(MangaMetaSchema),
                                  })
                                  const M2 = MangaReviewSchema
                                  const isAll = (
                                    input: unknown,
                                  ): input is typeof M0.Type & typeof M1.Type & typeof M2.Type =>
                                    Schema.is(M0)(input) &&
                                    Schema.is(M1)(input) &&
                                    Schema.is(M2)(input)
                                  return Schema.Unknown.pipe(
                                    Schema.decodeTo(Schema.declare(isAll), {
                                      decode: SchemaGetter.transformEffect((input) =>
                                        Effect.all([
                                          Schema.decodeUnknownEffect(M0)(input),
                                          Schema.decodeUnknownEffect(M1)(input),
                                          Schema.decodeUnknownEffect(M2)(input),
                                        ]).pipe(
                                          Effect.mapError((error) => error.issue),
                                          Effect.flatMap((values) => {
                                            const merged = values.every(
                                              (value) =>
                                                typeof value === 'object' &&
                                                value !== null &&
                                                !Array.isArray(value),
                                            )
                                              ? Object.assign({}, ...values)
                                              : values[0]
                                            return isAll(merged)
                                              ? Effect.succeed(merged)
                                              : Effect.fail(
                                                  new SchemaIssue.InvalidValue(undefined, merged),
                                                )
                                          }),
                                        ),
                                      ),
                                      encode: SchemaGetter.passthrough({ strict: false }),
                                    }),
                                  )
                                })(),
                              ]),
                            ),
                          ),
                        })
                        const M1 = PaginationSchema
                        const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
                          Schema.is(M0)(input) && Schema.is(M1)(input)
                        return Schema.Unknown.pipe(
                          Schema.decodeTo(Schema.declare(isAll), {
                            decode: SchemaGetter.transformEffect((input) =>
                              Effect.all([
                                Schema.decodeUnknownEffect(M0)(input),
                                Schema.decodeUnknownEffect(M1)(input),
                              ]).pipe(
                                Effect.mapError((error) => error.issue),
                                Effect.flatMap((values) => {
                                  const merged = values.every(
                                    (value) =>
                                      typeof value === 'object' &&
                                      value !== null &&
                                      !Array.isArray(value),
                                  )
                                    ? Object.assign({}, ...values)
                                    : values[0]
                                  return isAll(merged)
                                    ? Effect.succeed(merged)
                                    : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                                }),
                              ),
                            ),
                            encode: SchemaGetter.passthrough({ strict: false }),
                          }),
                        )
                      })(),
                    ),
                  }),
                ),
              ),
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
          type: Schema.optionalKey(TopReviewsTypeEnumSchema),
          preliminary: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          spoilers: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
